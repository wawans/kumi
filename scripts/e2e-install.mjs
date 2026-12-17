import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const builtRegistryPath = path.join(publicDir, "r", "registry.json");
const repoNodeModules = path.join(root, "node_modules");

const ITEMS_TO_INSTALL = [
  "@kumi/theme",
  "@kumi/button",
  "@kumi/field",
  "@kumi/layer-dialog",
  "@kumi/delete-resource",
];

const EXPECTED_UI_FILES = [
  "button.tsx",
  "field.tsx",
  "layer-dialog.tsx",
  "delete-resource.tsx",
  "alert.tsx",
  "input.tsx",
  "inline-copy-text.tsx",
  "scroll-area.tsx",
  "tooltip.tsx",
];

const INTERACTIVE_UI_FILES = [
  "button.tsx",
  "field.tsx",
  "layer-dialog.tsx",
  "delete-resource.tsx",
  "input.tsx",
  "inline-copy-text.tsx",
  "scroll-area.tsx",
  "tooltip.tsx",
];

function fail(message) {
  throw new Error(message);
}

function assert(condition, message) {
  if (!condition) {
    fail(message);
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function writeText(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, "utf8");
}

function readRepoPackageVersions() {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  return {
    dependencies: pkg.dependencies ?? {},
    devDependencies: pkg.devDependencies ?? {},
  };
}

const EXPECTED_SERVED_REGISTRY_PATHS = [
  "/r/theme.json",
  "/r/button.json",
  "/r/field.json",
  "/r/layer-dialog.json",
  "/r/delete-resource.json",
  "/r/utils.json",
  "/r/alert.json",
  "/r/input.json",
  "/r/inline-copy-text.json",
  "/r/scroll-area.json",
  "/r/tooltip.json",
];

function startStaticServer(serveDir) {
  return new Promise((resolve, reject) => {
    const resolvedBase = path.resolve(serveDir);
    const servedPaths = new Set();
    const server = http.createServer((req, res) => {
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405, { "content-type": "text/plain; charset=utf-8" });
        res.end("Method Not Allowed");
        return;
      }

      const rawUrl = req.url ?? "/";
      const pathname = decodeURIComponent(rawUrl.split("?")[0]);
      const relative = pathname.replace(/^\/+/, "");
      const filePath = path.resolve(resolvedBase, relative);

      if (
        filePath !== resolvedBase &&
        !filePath.startsWith(`${resolvedBase}${path.sep}`)
      ) {
        res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
        res.end("Forbidden");
        return;
      }

      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        res.end(`Not Found: ${pathname}`);
        return;
      }

      servedPaths.add(pathname);

      const ext = path.extname(filePath).toLowerCase();
      const contentType =
        ext === ".json"
          ? "application/json; charset=utf-8"
          : ext === ".css"
            ? "text/css; charset=utf-8"
            : "application/octet-stream";

      const content = fs.readFileSync(filePath);
      res.writeHead(200, {
        "content-type": contentType,
        "content-length": content.length,
      });
      if (req.method === "HEAD") {
        res.end();
      } else {
        res.end(content);
      }
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Failed to bind ephemeral HTTP server port"));
        return;
      }
      resolve({ server, port: address.port, servedPaths });
    });
  });
}

function closeServer(server) {
  return new Promise((resolve) => {
    server.close(() => resolve());
  });
}

function runCommand(command, args, cwd, label, timeoutMs = 120_000) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: ["ignore", "pipe", "pipe"],
      env: {
        ...process.env,
        CI: "1",
        NO_COLOR: "1",
      },
    });

    let stdout = "";
    let stderr = "";
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill("SIGKILL");
    }, timeoutMs);

    child.stdout.on("data", (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", (err) => {
      clearTimeout(timer);
      reject(new Error(`${label} failed to spawn: ${err.message}`));
    });

    child.on("close", (code, signal) => {
      clearTimeout(timer);
      if (timedOut) {
        reject(
          new Error(
            [
              `${label} timed out after ${timeoutMs}ms`,
              stdout.trim() ? `--- stdout ---\n${stdout.trim()}` : "",
              stderr.trim() ? `--- stderr ---\n${stderr.trim()}` : "",
            ]
              .filter(Boolean)
              .join("\n"),
          ),
        );
        return;
      }

      if (code !== 0) {
        const details = [
          `${label} exited with code ${code}${signal ? ` (signal ${signal})` : ""}`,
          stdout.trim() ? `--- stdout ---\n${stdout.trim()}` : "",
          stderr.trim() ? `--- stderr ---\n${stderr.trim()}` : "",
        ]
          .filter(Boolean)
          .join("\n");
        reject(new Error(details));
        return;
      }

      resolve({ stdout, stderr });
    });
  });
}

function buildSmokeTsx(uiAlias) {
  return `import * as React from "react";

import { Button } from "${uiAlias}/button";
import { DeleteResourceDialog } from "${uiAlias}/delete-resource";
import { Field } from "${uiAlias}/field";
import { Input } from "${uiAlias}/input";
import { LayerDialog } from "${uiAlias}/layer-dialog";

export function ConsumerSmoke(): React.ReactElement {
  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <Field label="Project name" description="Used for slugs." required>
        <Input name="project" placeholder="kumi-app" />
      </Field>

      <LayerDialog.Root open={open} onOpenChange={setOpen}>
        <LayerDialog.Trigger render={<Button variant="primary">Open</Button>} />
        <LayerDialog.Content size="sm">
          <LayerDialog.Title>Edit project</LayerDialog.Title>
          <LayerDialog.Description>
            Update your project configuration.
          </LayerDialog.Description>
          <LayerDialog.Body>
            <Field label="Display name">
              <Input defaultValue="Kumi" />
            </Field>
          </LayerDialog.Body>
          <LayerDialog.Actions>
            <LayerDialog.Action onClick={() => setOpen(false)}>
              Save
            </LayerDialog.Action>
          </LayerDialog.Actions>
        </LayerDialog.Content>
      </LayerDialog.Root>

      <DeleteResourceDialog
        resourceName="prod-db"
        resourceType="database"
        trigger={<Button variant="destructive">Delete</Button>}
        onConfirm={async () => {
          await Promise.resolve();
        }}
      />
    </div>
  );
}
`;
}

function assertCssAssertions(cssContent, fixtureName) {
  assert(
    cssContent.includes("--primary"),
    `[${fixtureName}] CSS missing --primary token`,
  );
  assert(
    cssContent.includes("--background"),
    `[${fixtureName}] CSS missing --background token`,
  );

  const fontSansMatch = cssContent.match(/--font-sans\s*:\s*([^;]+);/);
  assert(
    fontSansMatch !== null,
    `[${fixtureName}] CSS missing --font-sans declaration`,
  );
  const fontSansValue = fontSansMatch[1].trim();
  assert(
    fontSansValue.includes("ui-sans-serif"),
    `[${fixtureName}] --font-sans missing ui-sans-serif (got: ${fontSansValue})`,
  );
  assert(
    !cssContent.includes("ui-sans-system"),
    `[${fixtureName}] CSS unexpectedly contains ui-sans-system`,
  );
  assert(
    !fontSansValue.endsWith(","),
    `[${fixtureName}] --font-sans has a trailing comma (got: ${fontSansValue})`,
  );

  assert(
    cssContent.includes("#root, #__next, .root"),
    `[${fixtureName}] CSS missing "#root, #__next, .root" selector`,
  );
  assert(
    /isolation\s*:\s*isolate/.test(cssContent),
    `[${fixtureName}] CSS missing "isolation: isolate" declaration`,
  );
}

function assertExpectedFiles(fixtureDir, utilsRelPath, uiRelDir, fixtureName) {
  const utilsPath = path.join(fixtureDir, utilsRelPath);
  assert(
    fs.existsSync(utilsPath),
    `[${fixtureName}] Missing expected utils file: ${utilsRelPath}`,
  );

  for (const filename of EXPECTED_UI_FILES) {
    const filePath = path.join(fixtureDir, uiRelDir, filename);
    assert(
      fs.existsSync(filePath),
      `[${fixtureName}] Missing expected UI file: ${path.join(uiRelDir, filename)}`,
    );
  }
}

function assertRscFixtureSpecifics(fixtureDir, uiRelDir, fixtureName) {
  for (const filename of INTERACTIVE_UI_FILES) {
    const filePath = path.join(fixtureDir, uiRelDir, filename);
    const content = fs.readFileSync(filePath, "utf8");
    const firstNonEmptyLine = content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line.length > 0);
    assert(
      firstNonEmptyLine === '"use client";' ||
        firstNonEmptyLine === "'use client';" ||
        firstNonEmptyLine === '"use client"' ||
        firstNonEmptyLine === "'use client'",
      `[${fixtureName}] Interactive component ${filename} lost "use client" directive (first line: ${JSON.stringify(firstNonEmptyLine)})`,
    );
  }

  const deleteResourcePath = path.join(
    fixtureDir,
    uiRelDir,
    "delete-resource.tsx",
  );
  const deleteResourceContent = fs.readFileSync(deleteResourcePath, "utf8");

  const expectedImports = [
    "@/ui/alert",
    "@/ui/field",
    "@/ui/inline-copy-text",
    "@/ui/input",
    "@/ui/layer-dialog",
  ];
  for (const specifier of expectedImports) {
    assert(
      deleteResourceContent.includes(`"${specifier}"`) ||
        deleteResourceContent.includes(`'${specifier}'`),
      `[${fixtureName}] delete-resource.tsx did not rewrite import to ${specifier}`,
    );
  }

  assert(
    !deleteResourceContent.includes("@/components/ui/"),
    `[${fixtureName}] delete-resource.tsx still contains unrewritten "@/components/ui/" import`,
  );

  assert(
    !/(?:from|import)\s+["']\.\//.test(deleteResourceContent),
    `[${fixtureName}] delete-resource.tsx contains a "./" relative import`,
  );

  // Also ensure other UI files rewritten to @/ui have no unrewritten @/components/ui/ or ./ imports
  for (const filename of EXPECTED_UI_FILES) {
    const filePath = path.join(fixtureDir, uiRelDir, filename);
    const content = fs.readFileSync(filePath, "utf8");
    assert(
      !content.includes("@/components/ui/"),
      `[${fixtureName}] ${filename} still contains unrewritten "@/components/ui/" import`,
    );
    assert(
      !/(?:from|import)\s+["']\.\//.test(content),
      `[${fixtureName}] ${filename} contains a "./" relative import`,
    );
  }
}

function linkRepoNodeModules(fixtureDir) {
  const target = path.join(fixtureDir, "node_modules");
  if (fs.existsSync(target)) {
    const stat = fs.lstatSync(target);
    if (stat.isSymbolicLink()) {
      fs.unlinkSync(target);
    } else {
      fs.rmSync(target, { recursive: true, force: true });
    }
  }
  fs.symlinkSync(repoNodeModules, target, "dir");
}

function cleanupFixtureDir(fixtureDir) {
  if (!fixtureDir || !fs.existsSync(fixtureDir)) return;
  const nodeModulesPath = path.join(fixtureDir, "node_modules");
  try {
    if (fs.lstatSync(nodeModulesPath).isSymbolicLink()) {
      fs.unlinkSync(nodeModulesPath);
    }
  } catch {
    // node_modules link may not exist yet
  }
  fs.rmSync(fixtureDir, { recursive: true, force: true });
}

function setupViteFixture(fixtureDir, registryUrl, pkgVersions) {
  writeJson(path.join(fixtureDir, "package.json"), {
    name: "kumi-e2e-vite-consumer",
    private: true,
    type: "module",
    dependencies: {
      "@base-ui/react": pkgVersions.dependencies["@base-ui/react"],
      "@phosphor-icons/react": pkgVersions.dependencies["@phosphor-icons/react"],
      "class-variance-authority":
        pkgVersions.dependencies["class-variance-authority"],
      clsx: pkgVersions.dependencies.clsx,
      react: pkgVersions.dependencies.react,
      "react-dom": pkgVersions.dependencies["react-dom"],
      "tailwind-merge": pkgVersions.dependencies["tailwind-merge"],
    },
    devDependencies: {
      "@tailwindcss/vite": pkgVersions.devDependencies["@tailwindcss/vite"],
      "@types/react": pkgVersions.devDependencies["@types/react"],
      "@types/react-dom": pkgVersions.devDependencies["@types/react-dom"],
      tailwindcss: pkgVersions.devDependencies.tailwindcss,
      typescript: pkgVersions.devDependencies.typescript,
      vite: pkgVersions.devDependencies.vite,
    },
  });

  writeJson(path.join(fixtureDir, "tsconfig.json"), {
    compilerOptions: {
      target: "ES2022",
      lib: ["ES2022", "DOM", "DOM.Iterable"],
      module: "ESNext",
      moduleResolution: "bundler",
      jsx: "react-jsx",
      strict: true,
      skipLibCheck: true,
      esModuleInterop: true,
      isolatedModules: true,
      noEmit: true,
      baseUrl: ".",
      paths: {
        "@/*": ["./src/*"],
      },
    },
    include: ["src"],
  });

  writeText(path.join(fixtureDir, "src/index.css"), '@import "tailwindcss";\n');

  writeJson(path.join(fixtureDir, "components.json"), {
    $schema: "https://ui.shadcn.com/schema/components.json",
    style: "new-york",
    rsc: false,
    tsx: true,
    tailwind: {
      config: "",
      css: "src/index.css",
      baseColor: "neutral",
      cssVariables: true,
      prefix: "",
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/utils",
      ui: "@/components/ui",
      lib: "@/lib",
      hooks: "@/hooks",
    },
    iconLibrary: "phosphor",
    registries: {
      "@kumi": registryUrl,
    },
  });
}

function setupNextFixture(fixtureDir, registryUrl, pkgVersions) {
  writeJson(path.join(fixtureDir, "package.json"), {
    name: "kumi-e2e-next-consumer",
    private: true,
    dependencies: {
      "@base-ui/react": pkgVersions.dependencies["@base-ui/react"],
      "@phosphor-icons/react": pkgVersions.dependencies["@phosphor-icons/react"],
      "class-variance-authority":
        pkgVersions.dependencies["class-variance-authority"],
      clsx: pkgVersions.dependencies.clsx,
      next: "^15.0.0",
      react: pkgVersions.dependencies.react,
      "react-dom": pkgVersions.dependencies["react-dom"],
      "tailwind-merge": pkgVersions.dependencies["tailwind-merge"],
    },
    devDependencies: {
      "@types/react": pkgVersions.devDependencies["@types/react"],
      "@types/react-dom": pkgVersions.devDependencies["@types/react-dom"],
      tailwindcss: pkgVersions.devDependencies.tailwindcss,
      typescript: pkgVersions.devDependencies.typescript,
    },
  });

  writeJson(path.join(fixtureDir, "tsconfig.json"), {
    compilerOptions: {
      target: "ES2022",
      lib: ["ES2022", "DOM", "DOM.Iterable"],
      module: "ESNext",
      moduleResolution: "bundler",
      jsx: "react-jsx",
      strict: true,
      skipLibCheck: true,
      esModuleInterop: true,
      isolatedModules: true,
      noEmit: true,
      baseUrl: ".",
      paths: {
        "@/*": ["./*"],
      },
    },
    include: ["app", "ui", "components", "lib"],
  });

  writeText(
    path.join(fixtureDir, "app/globals.css"),
    '@import "tailwindcss";\n',
  );

  writeJson(path.join(fixtureDir, "components.json"), {
    $schema: "https://ui.shadcn.com/schema/components.json",
    style: "new-york",
    rsc: true,
    tsx: true,
    tailwind: {
      config: "",
      css: "app/globals.css",
      baseColor: "neutral",
      cssVariables: true,
      prefix: "",
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/utils",
      ui: "@/ui",
      lib: "@/lib",
      hooks: "@/hooks",
    },
    iconLibrary: "phosphor",
    registries: {
      "@kumi": registryUrl,
    },
  });
}

async function runFixtureTest({
  name,
  fixtureDir,
  cssRelPath,
  utilsRelPath,
  uiRelDir,
  uiAlias,
  smokeRelPath,
  rsc,
  servedPaths,
}) {
  const t0 = Date.now();
  servedPaths.clear();

  console.log(`\n==> [${name}] Installing items via shadcn CLI...`);
  await runCommand(
    "npx",
    ["--yes", "shadcn@latest", "add", "-y", "-o", ...ITEMS_TO_INSTALL],
    fixtureDir,
    `[${name}] shadcn add`,
  );

  for (const expectedPath of EXPECTED_SERVED_REGISTRY_PATHS) {
    assert(
      servedPaths.has(expectedPath),
      `[${name}] Expected local registry server to serve ${expectedPath}`,
    );
  }

  console.log(`==> [${name}] Verifying CSS tokens and rules...`);
  const cssPath = path.join(fixtureDir, cssRelPath);
  assert(
    fs.existsSync(cssPath),
    `[${name}] Missing consumer CSS file: ${cssRelPath}`,
  );
  const cssContent = fs.readFileSync(cssPath, "utf8");
  assertCssAssertions(cssContent, name);

  console.log(`==> [${name}] Verifying direct and transitive files...`);
  assertExpectedFiles(fixtureDir, utilsRelPath, uiRelDir, name);

  if (rsc) {
    console.log(
      `==> [${name}] Verifying "use client" preservation and @/ui alias rewrites...`,
    );
    assertRscFixtureSpecifics(fixtureDir, uiRelDir, name);
  } else {
    for (const filename of EXPECTED_UI_FILES) {
      const content = fs.readFileSync(
        path.join(fixtureDir, uiRelDir, filename),
        "utf8",
      );
      assert(
        !/(?:from|import)\s+["']\.\//.test(content),
        `[${name}] ${filename} contains a "./" relative import`,
      );
    }
  }

  console.log(`==> [${name}] Writing smoke.tsx and running tsc --noEmit...`);
  writeText(path.join(fixtureDir, smokeRelPath), buildSmokeTsx(uiAlias));
  linkRepoNodeModules(fixtureDir);

  const tscBin = path.join(fixtureDir, "node_modules", ".bin", "tsc");
  await runCommand(tscBin, ["--noEmit"], fixtureDir, `[${name}] tsc --noEmit`);

  const elapsed = ((Date.now() - t0) / 1000).toFixed(2);
  console.log(`✓ [${name}] Passed in ${elapsed}s`);
}

async function main() {
  const startedAt = Date.now();

  if (!fs.existsSync(builtRegistryPath)) {
    console.error(
      `Missing ${path.relative(root, builtRegistryPath)}. Run \`pnpm registry:build\` first.`,
    );
    process.exit(1);
  }

  if (!fs.existsSync(repoNodeModules)) {
    console.error(
      `Missing ${path.relative(root, repoNodeModules)}. Install workspace dependencies first.`,
    );
    process.exit(1);
  }

  const pkgVersions = readRepoPackageVersions();
  const { server, port, servedPaths } = await startStaticServer(publicDir);
  const registryUrl = `http://127.0.0.1:${port}/r/{name}.json`;

  const tempDirs = [];
  try {
    console.log(`Serving public/ at http://127.0.0.1:${port}`);

    const viteDir = fs.mkdtempSync(path.join(os.tmpdir(), "kumi-e2e-vite-"));
    tempDirs.push(viteDir);
    setupViteFixture(viteDir, registryUrl, pkgVersions);

    await runFixtureTest({
      name: "vite-tailwind-v4 (rsc: false)",
      fixtureDir: viteDir,
      cssRelPath: "src/index.css",
      utilsRelPath: "src/lib/utils.ts",
      uiRelDir: "src/components/ui",
      uiAlias: "@/components/ui",
      smokeRelPath: "src/smoke.tsx",
      rsc: false,
      servedPaths,
    });

    const nextDir = fs.mkdtempSync(path.join(os.tmpdir(), "kumi-e2e-next-"));
    tempDirs.push(nextDir);
    setupNextFixture(nextDir, registryUrl, pkgVersions);

    await runFixtureTest({
      name: "nextjs-app-router (rsc: true, ui: @/ui)",
      fixtureDir: nextDir,
      cssRelPath: "app/globals.css",
      utilsRelPath: "lib/utils.ts",
      uiRelDir: "ui",
      uiAlias: "@/ui",
      smokeRelPath: "app/smoke.tsx",
      rsc: true,
      servedPaths,
    });

    const totalSec = ((Date.now() - startedAt) / 1000).toFixed(2);
    console.log(`\nAll consumer E2E smoke tests passed in ${totalSec}s.`);
  } finally {
    await closeServer(server);
    for (const dir of tempDirs) {
      cleanupFixtureDir(dir);
    }
  }
}

main().catch((err) => {
  console.error(`\nConsumer E2E smoke test failed:\n${err.message}`);
  process.exit(1);
});
