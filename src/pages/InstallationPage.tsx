import { Alert } from "@/components/ui/alert";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { REGISTRY_URL } from "@/data/catalog";
import { RouteLink, usePageTitle } from "@/router";

const COMPONENTS_JSON = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "tsx": true,
  "tailwind": {
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  },
  "registries": {
    "@kumi": "${REGISTRY_URL}"
  }
}`;

const PROVIDERS_CODE = `import { ToastProvider } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ShikiProvider } from "@/components/ui/code-highlighted";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <TooltipProvider delay={250}>
        <ShikiProvider languages={["tsx", "typescript", "bash", "json"]}>
          {children}
        </ShikiProvider>
      </TooltipProvider>
    </ToastProvider>
  );
}`;

const DARK_MODE_CODE = `// Toggle dark mode anywhere by toggling the .dark class on <html>
document.documentElement.classList.toggle("dark");`;

const NEXTJS_LAYOUT_CODE = `export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="root">{children}</div>
      </body>
    </html>
  );
}`;

export function InstallationPage() {
  usePageTitle("Installation — Kumi UI");

  return (
    <article className="grid max-w-3xl gap-8">
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>Installation</PageHeaderTitle>
            <PageHeaderDescription>
              Register the <code className="font-mono">@kumi</code> namespace in
              a React + Tailwind CSS v4 project and install components directly
              into your source tree via the shadcn CLI.
            </PageHeaderDescription>
          </PageHeaderHeading>
        </PageHeaderRow>
      </PageHeader>

      <Alert variant="info" title="Prerequisites">
        Kumi targets React 18/19 and Tailwind CSS v4 (
        <code className="font-mono">@tailwindcss/vite</code> or PostCSS v4).
        Because it is a copy-paste registry, there is no runtime Kumi npm
        package — you own the generated source files.
      </Alert>

      {/* Step 1 */}
      <section id="register-namespace" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          1. Register the @kumi namespace
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Add <code className="font-mono text-foreground">@kumi</code> to your{" "}
          <code className="font-mono text-foreground">components.json</code>{" "}
          either via the CLI or manually:
        </p>

        <Tabs defaultValue="cli">
          <TabsList variant="default" size="sm">
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="json">components.json</TabsTrigger>
          </TabsList>
          <TabsContent value="cli">
            <ClipboardText
              text={`pnpm dlx shadcn@latest registry add @kumi=${REGISTRY_URL}`}
            />
          </TabsContent>
          <TabsContent value="json">
            <CodeHighlighted
              title="components.json"
              code={COMPONENTS_JSON}
              lang="json"
              showCopyButton
              className="text-xs"
            />
          </TabsContent>
        </Tabs>
      </section>

      {/* Step 2 */}
      <section id="install-theme" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          2. Install the Kumi theme
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Install <code className="font-mono text-foreground">@kumi/theme</code>{" "}
          first. It merges all OKLCH <code className="font-mono">:root</code>{" "}
          and <code className="font-mono">.dark</code> tokens, Tailwind v4{" "}
          <code className="font-mono">@theme inline</code> mappings, and{" "}
          <code className="font-mono">
            #root, #__next, .root {"{ isolation: isolate; }"}
          </code>{" "}
          for clean Base UI portal layering into your global stylesheet.
        </p>
        <ClipboardText text="pnpm dlx shadcn@latest add @kumi/theme" />
        <p className="text-xs text-muted-foreground">
          Inspect all surface, status, and chart variables on the{" "}
          <RouteLink
            to="/docs/tokens"
            className="underline underline-offset-2 hover:text-foreground"
          >
            Design Tokens
          </RouteLink>{" "}
          page.
        </p>
      </section>

      {/* Step 3 */}
      <section id="add-components" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          3. Add components &amp; blocks
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Install any combination of components. Transitive dependencies
          (including <code className="font-mono text-foreground">@kumi/utils</code>{" "}
          for <code className="font-mono">cn()</code> and npm packages like{" "}
          <code className="font-mono">@base-ui/react</code> and{" "}
          <code className="font-mono">@phosphor-icons/react</code>) are resolved
          automatically.
        </p>
        <ClipboardText text="pnpm dlx shadcn@latest add @kumi/button @kumi/input @kumi/field @kumi/layer-dialog" />
      </section>

      {/* Step 4 */}
      <section id="root-providers" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          4. Optional root providers
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          If you use <code className="font-mono">Toast</code>,{" "}
          <code className="font-mono">Tooltip</code>, or{" "}
          <code className="font-mono">CodeHighlighted</code>, wrap your app root
          once so delays, toast queues, and the Shiki highlighter are shared:
        </p>
        <CodeHighlighted
          title="src/providers.tsx"
          code={PROVIDERS_CODE}
          lang="tsx"
          showCopyButton
          className="text-xs"
        />
      </section>

      {/* Step 5 */}
      <section id="dark-mode" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          5. Dark mode
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Kumi switches themes purely through CSS variables keyed off the{" "}
          <code className="font-mono text-foreground">.dark</code> class on{" "}
          <code className="font-mono text-foreground">&lt;html&gt;</code>. No
          component contains hardcoded <code className="font-mono">dark:</code>{" "}
          utility overrides.
        </p>
        <CodeHighlighted
          code={DARK_MODE_CODE}
          lang="typescript"
          showCopyButton
          className="text-xs"
        />
      </section>

      {/* Step 6 */}
      <section id="nextjs-app-router" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          6. Next.js App Router
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Interactive <code className="font-mono text-foreground">@kumi/*</code>{" "}
          components ship with a{" "}
          <code className="font-mono text-foreground">&quot;use client&quot;</code>{" "}
          directive (handled automatically by{" "}
          <code className="font-mono text-foreground">shadcn add</code>).
          Because App Router layouts do not render a{" "}
          <code className="font-mono">#root</code> or{" "}
          <code className="font-mono">#__next</code> container, wrap your root
          layout in a{" "}
          <code className="font-mono text-foreground">
            className=&quot;root&quot;
          </code>{" "}
          element so <code className="font-mono">@kumi/theme</code>&apos;s portal
          isolation rule keeps Base UI dialogs, popovers, and menus stacked
          cleanly above page content:
        </p>
        <CodeHighlighted
          title="app/layout.tsx"
          code={NEXTJS_LAYOUT_CODE}
          lang="tsx"
          showCopyButton
          className="text-xs"
        />
      </section>
    </article>
  );
}
