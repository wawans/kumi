import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import { LayerCard } from "@/components/ui/layer-card";

const sampleHandlerCode = `export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const cached = await env.EDGE_STORE.get(url.pathname);
    if (cached) return new Response(cached, { headers: { "x-cache": "HIT" } });

    return new Response("Hello from Kumi edge", { status: 200 });
  },
};`;

const sampleBashCode = `# Install theme and components
pnpm dlx shadcn@latest add @kumi/theme
pnpm dlx shadcn@latest add @kumi/button @kumi/code-highlighted`;

const sampleJsonCode = `{
  "registries": {
    "@kumi": "https://wawans.github.io/kumi/r/{name}.json"
  }
}`;

const sampleCssCode = `:root {
  --primary: oklch(0.5772 0.2324 260);
  --card: oklch(0.99 0 0);
  --border: oklch(0.9 0 0);
}`;

function InteractiveHighlightDemo() {
  const [focusSection, setFocusSection] = React.useState<"cache" | "response">("cache");

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="xs"
          variant={focusSection === "cache" ? "primary" : "secondary"}
          onClick={() => setFocusSection("cache")}
        >
          Highlight cache lookup (lines 4–5)
        </Button>
        <Button
          size="xs"
          variant={focusSection === "response" ? "primary" : "secondary"}
          onClick={() => setFocusSection("response")}
        >
          Highlight fallback response (line 7)
        </Button>
      </div>
      <CodeHighlighted
        lang="typescript"
        code={sampleHandlerCode}
        showLineNumbers
        highlightLines={focusSection === "cache" ? [4, 5] : [7]}
        showCopyButton
        labels={{ copy: "Copy snippet", copied: "Snippet copied" }}
      />
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "code-highlighted",
  usage: `import { CodeHighlighted, ShikiProvider } from "@/components/ui/code-highlighted";

export function Example() {
  return (
    <ShikiProvider languages={["typescript", "bash", "json"]}>
      <CodeHighlighted
        title="src/handler.ts"
        lang="typescript"
        code={\`export const greeting: string = "Hello, Kumi";\`}
        showLineNumbers
        showCopyButton
      />
    </ShikiProvider>
  );
}`,
  hero: {
    description:
      "Syntax-highlighted code block powered by Shiki's WASM-free JavaScript engine with dual light/dark themes, line numbers, line emphasis, and copy feedback.",
    layout: "padded",
    code: `import { CodeHighlighted } from "@/components/ui/code-highlighted";

const code = \`export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const cached = await env.EDGE_STORE.get(url.pathname);
    if (cached) return new Response(cached, { headers: { "x-cache": "HIT" } });

    return new Response("Hello from Kumi edge", { status: 200 });
  },
};\`;

export function CodeHighlightedHero() {
  return (
    <CodeHighlighted
      title="src/handler.ts"
      lang="typescript"
      code={code}
      showLineNumbers
      highlightLines={[4, 5]}
      showCopyButton
    />
  );
}`,
    render: () => (
      <CodeHighlighted
        title="src/handler.ts"
        lang="typescript"
        code={sampleHandlerCode}
        showLineNumbers
        highlightLines={[4, 5]}
        showCopyButton
      />
    ),
  },
  examples: [
    {
      id: "plain-in-layer-card",
      title: "Plain Variant Inside LayerCard",
      description:
        "Use variant=\"plain\" to strip the outer card chrome when embedding code blocks inside LayerCard panels or split grids.",
      layout: "padded",
      code: `import { Badge } from "@/components/ui/badge";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import { LayerCard } from "@/components/ui/layer-card";

export function SplitCodeCard() {
  return (
    <LayerCard>
      <LayerCard.Secondary className="justify-between">
        <span className="text-foreground">Plain variant inside LayerCard</span>
        <Badge variant="outline">Shared ShikiProvider</Badge>
      </LayerCard.Secondary>
      <LayerCard.Primary className="gap-0 p-0">
        <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
          <CodeHighlighted
            variant="plain"
            lang="bash"
            code={\`# Install theme and components
pnpm dlx shadcn@latest add @kumi/theme
pnpm dlx shadcn@latest add @kumi/button @kumi/code-highlighted\`}
            showCopyButton
          />
          <CodeHighlighted
            variant="plain"
            lang="json"
            code={\`{
  "registries": {
    "@kumi": "https://wawans.github.io/kumi/r/{name}.json"
  }
}\`}
            showLineNumbers
          />
        </div>
      </LayerCard.Primary>
    </LayerCard>
  );
}`,
      render: () => (
        <LayerCard>
          <LayerCard.Secondary className="justify-between">
            <span className="text-foreground">Plain variant inside LayerCard</span>
            <Badge variant="outline">Shared ShikiProvider</Badge>
          </LayerCard.Secondary>
          <LayerCard.Primary className="gap-0 p-0">
            <div className="grid divide-y divide-border md:grid-cols-2 md:divide-x md:divide-y-0">
              <CodeHighlighted
                variant="plain"
                lang="bash"
                code={sampleBashCode}
                showCopyButton
              />
              <CodeHighlighted
                variant="plain"
                lang="json"
                code={sampleJsonCode}
                showLineNumbers
              />
            </div>
          </LayerCard.Primary>
        </LayerCard>
      ),
    },
    {
      id: "floating-copy-and-line-highlights",
      title: "Dynamic Line Highlights & Floating Copy",
      description:
        "When title is omitted, showCopyButton floats cleanly in the top-right corner. Pass highlightLines to call attention to specific lines.",
      layout: "padded",
      code: `import * as React from "react";
import { Button } from "@/components/ui/button";
import { CodeHighlighted } from "@/components/ui/code-highlighted";

export function InteractiveHighlightDemo({ code }: { code: string }) {
  const [focusSection, setFocusSection] = React.useState<"cache" | "response">("cache");

  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="xs"
          variant={focusSection === "cache" ? "primary" : "secondary"}
          onClick={() => setFocusSection("cache")}
        >
          Highlight cache lookup (lines 4–5)
        </Button>
        <Button
          size="xs"
          variant={focusSection === "response" ? "primary" : "secondary"}
          onClick={() => setFocusSection("response")}
        >
          Highlight fallback response (line 7)
        </Button>
      </div>
      <CodeHighlighted
        lang="typescript"
        code={code}
        showLineNumbers
        highlightLines={focusSection === "cache" ? [4, 5] : [7]}
        showCopyButton
        labels={{ copy: "Copy snippet", copied: "Snippet copied" }}
      />
    </div>
  );
}`,
      render: () => <InteractiveHighlightDemo />,
    },
    {
      id: "css-tokens",
      title: "CSS Grammar Example",
      description:
        "Grammars not preloaded by ShikiProvider are loaded on demand when a CodeHighlighted block mounts.",
      layout: "padded",
      code: `<CodeHighlighted
  title="tokens.css"
  lang="css"
  code={\`:root {
  --primary: oklch(0.5772 0.2324 260);
  --card: oklch(0.99 0 0);
  --border: oklch(0.9 0 0);
}\`}
  showLineNumbers
  showCopyButton
/>`,
      render: () => (
        <CodeHighlighted
          title="tokens.css"
          lang="css"
          code={sampleCssCode}
          showLineNumbers
          showCopyButton
        />
      ),
    },
  ],
  exports: [
    "ShikiProvider",
    "CodeHighlighted",
    "useShikiHighlighter",
    "codeHighlightedVariants",
  ],
  api: [
    {
      name: "CodeHighlighted",
      description:
        "Syntax-highlighted code block that renders plain monospace text while grammars load and switches cleanly between github-light and vesper themes.",
      props: [
        {
          name: "code",
          type: "string",
          description:
            "Source code string to tokenize and display. A single trailing newline is trimmed automatically.",
        },
        {
          name: "lang",
          type: "string",
          description:
            'Shiki language identifier such as "tsx", "typescript", "bash", "json", or "css". Short aliases (ts, js, sh, shell, yml, md, py) are normalized automatically.',
        },
        {
          name: "variant",
          type: '"default" | "plain"',
          default: '"default"',
          description:
            '"default" renders a rounded card surface with a hairline ring; "plain" renders transparently for embedding inside another container.',
        },
        {
          name: "title",
          type: "string",
          description:
            "Optional filename or label shown in an elevated header bar above the code area.",
        },
        {
          name: "showLineNumbers",
          type: "boolean",
          default: "false",
          description:
            "Displays 1-indexed, non-selectable line numbers along the left gutter.",
        },
        {
          name: "highlightLines",
          type: "number[]",
          description:
            "1-indexed line numbers emphasized with a primary left accent border and tinted row background.",
        },
        {
          name: "showCopyButton",
          type: "boolean",
          default: "false",
          description:
            "Renders a copy button in the header bar when title is provided, or floating at the top-right corner when title is omitted.",
        },
        {
          name: "labels",
          type: "{ copy?: string; copied?: string }",
          description:
            "Per-instance localized copy button labels. Overrides any labels passed to ShikiProvider.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes merged onto the outer wrapper.",
        },
      ],
    },
    {
      name: "ShikiProvider",
      description:
        "Optional root provider that preloads languages and shares a single WASM-free Shiki JS regex engine instance across descendant blocks.",
      props: [
        {
          name: "languages",
          type: "string[]",
          default: "[]",
          description:
            "Shiki language identifiers to preload immediately when the provider mounts.",
        },
        {
          name: "labels",
          type: "{ copy?: string; copied?: string }",
          description:
            "Default copy and copied button labels inherited by all descendant CodeHighlighted instances.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Application subtree that consumes the shared highlighter.",
        },
      ],
    },
    {
      name: "useShikiHighlighter",
      description:
        "Hook returning highlightTokens(code, lang), ensureLang(lang), isLoading, isReady, error, labels, and hasProvider for building custom syntax views.",
      props: [],
    },
  ],
  notes: [
    "Wrap your app root in a single <ShikiProvider languages={[...]}> so grammars preload once and every CodeHighlighted block shares the same singleton highlighter without duplicate <style> tags.",
    "Uses shiki/core with createJavaScriptRegexEngine() instead of Oniguruma WASM, keeping bundles lightweight and compatible with edge runtimes.",
    "Token colors are emitted as --shiki-light and --shiki-dark CSS variables so switching between light and dark themes happens instantaneously without re-tokenizing.",
    "Line numbers use aria-hidden=\"true\" and select-none so users can drag-select or copy code cleanly, and copy feedback is announced via an aria-live=\"polite\" region.",
  ],
};

export default doc;
