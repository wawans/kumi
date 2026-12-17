import * as React from "react";
import {
  ArrowSquareOutIcon,
  CheckCircleIcon,
  PlugsConnectedIcon,
  RobotIcon,
  SparkleIcon,
} from "@phosphor-icons/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ClipboardText } from "@/components/ui/clipboard-text";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/ui/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LLMS_TXT_URL,
  REGISTRY_URL,
  REPO_URL,
  SITE_URL,
  TOTAL_REGISTRY_COUNT,
} from "@/data/catalog";
import { loadSkillFile } from "@/data/source-loader";
import { usePageTitle } from "@/router";

const LLMS_FULL_TXT_URL = `${SITE_URL}/llms-full.txt`;

const SUPPORTED_AGENTS = [
  "Claude Code",
  "Cursor",
  "Codex",
  "Antigravity",
  "Gemini CLI",
  "OpenCode",
  "Windsurf",
];

const MCP_AGENTS = ["Claude Code", "Cursor", "Codex", "Antigravity"];

const SKILL_HIGHLIGHTS = [
  "Reads your components.json and installs missing @kumi/* items via the shadcn CLI instead of hand-rolling primitives.",
  "Enforces Base UI's render prop pattern and prevents Radix asChild mistakes.",
  "Uses semantic Tailwind v4 tokens only — never hardcoded raw colors or dark: overrides.",
  "Applies Kumi conventions automatically: secondary-default buttons, Field form wiring, Phosphor icons, and LayerDialog / DeleteResourceDialog patterns.",
  `Includes targeted reference files for all ${TOTAL_REGISTRY_COUNT} registry items, OKLCH tokens, and composition patterns.`,
];

const MCP_CAPABILITIES = [
  "Browse and search all @kumi components and composed blocks live by keyword or category.",
  "Inspect full registry item source code, exported symbols, and transitive @kumi/* dependencies before adding files.",
  "Install components directly from natural-language prompts (for example: “Add @kumi/data-table and @kumi/delete-resource”).",
];

const MCP_COMPONENTS_JSON = `{
  "registries": {
    "@kumi": "${REGISTRY_URL}"
  }
}`;

export function SkillsPage() {
  usePageTitle("Agent Skills — Kumi UI");

  const [skillMd, setSkillMd] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    loadSkillFile("SKILL.md").then((content) => {
      if (active) setSkillMd(content ?? "");
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <article className="grid max-w-3xl gap-8">
      <PageHeader>
        <PageHeaderRow>
          <PageHeaderHeading>
            <PageHeaderTitle>
              <span>Agent Skills</span>
              <Badge variant="info" appearance="dot">
                agentskills.io
              </Badge>
            </PageHeaderTitle>
            <PageHeaderDescription>
              Provide coding agents with a structured reference for Kumi&apos;s{" "}
              {TOTAL_REGISTRY_COUNT} registry items, Base UI render-prop
              patterns, and OKLCH design tokens.
            </PageHeaderDescription>
          </PageHeaderHeading>
        </PageHeaderRow>
      </PageHeader>

      {/* Install CLI */}
      <section id="install" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          Install the Kumi skill
        </h2>
        <p className="text-sm text-muted-foreground">
          Run the standard <code className="font-mono text-foreground">skills</code>{" "}
          CLI in your project directory to copy{" "}
          <code className="font-mono text-foreground">skills/kumi/</code> into
          your agent&apos;s skill folder:
        </p>

        <Tabs defaultValue="pnpm">
          <TabsList variant="default" size="sm">
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="yarn">yarn</TabsTrigger>
            <TabsTrigger value="bun">bun</TabsTrigger>
          </TabsList>
          <TabsContent value="pnpm">
            <ClipboardText text="pnpm dlx skills add wawans/kumi" />
          </TabsContent>
          <TabsContent value="npm">
            <ClipboardText text="npx skills add wawans/kumi" />
          </TabsContent>
          <TabsContent value="yarn">
            <ClipboardText text="yarn dlx skills add wawans/kumi" />
          </TabsContent>
          <TabsContent value="bun">
            <ClipboardText text="bun x skills add wawans/kumi" />
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs text-muted-foreground">Works with:</span>
          {SUPPORTED_AGENTS.map((agent) => (
            <Badge key={agent} variant="neutral">
              {agent}
            </Badge>
          ))}
        </div>
      </section>

      {/* shadcn MCP Server */}
      <section id="mcp" className="grid gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            shadcn MCP Server
          </h2>
          <Badge variant="secondary">Model Context Protocol</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          Once <code className="font-mono text-foreground">@kumi</code> is
          registered in{" "}
          <code className="font-mono text-foreground">components.json</code>,
          initialize the official shadcn MCP server so coding agents can browse,
          search, and install{" "}
          <code className="font-mono text-foreground">@kumi/*</code> components
          live over MCP.
        </p>

        <CodeHighlighted
          title="components.json"
          code={MCP_COMPONENTS_JSON}
          lang="json"
          showCopyButton
          className="text-xs"
        />

        <Tabs defaultValue="pnpm">
          <TabsList variant="default" size="sm">
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="yarn">yarn</TabsTrigger>
            <TabsTrigger value="bun">bun</TabsTrigger>
          </TabsList>
          <TabsContent value="pnpm">
            <ClipboardText text="pnpm dlx shadcn@latest mcp init" />
          </TabsContent>
          <TabsContent value="npm">
            <ClipboardText text="npx shadcn@latest mcp init" />
          </TabsContent>
          <TabsContent value="yarn">
            <ClipboardText text="yarn dlx shadcn@latest mcp init" />
          </TabsContent>
          <TabsContent value="bun">
            <ClipboardText text="bun x shadcn@latest mcp init" />
          </TabsContent>
        </Tabs>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <PlugsConnectedIcon className="size-4 text-primary" aria-hidden />
              Live Registry Access Over MCP
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <ul className="grid gap-2">
              {MCP_CAPABILITIES.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
                >
                  <CheckCircleIcon
                    className="mt-0.5 size-3.5 shrink-0 text-success-tint-foreground"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-xs text-muted-foreground">
                MCP clients:
              </span>
              {MCP_AGENTS.map((agent) => (
                <Badge key={agent} variant="neutral">
                  {agent}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* What it teaches */}
      <section id="what-it-teaches" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          What the skill includes
        </h2>

        <ul className="grid gap-2 rounded-lg bg-card p-4 ring-1 ring-border">
          {SKILL_HIGHLIGHTS.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground"
            >
              <CheckCircleIcon
                className="mt-0.5 size-3.5 shrink-0 text-success-tint-foreground"
                aria-hidden
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <SparkleIcon className="size-4 text-primary" aria-hidden />
                Package Structure
              </CardTitle>
            </CardHeader>
            <CardContent className="font-mono text-xs leading-relaxed text-muted-foreground">
              <div>skills/kumi/</div>
              <div className="pl-3">├── SKILL.md</div>
              <div className="pl-3">└── references/</div>
              <div className="pl-7">├── catalog.md</div>
              <div className="pl-7">├── tokens.md</div>
              <div className="pl-7">└── patterns.md</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <RobotIcon className="size-4 text-primary" aria-hidden />
                Plain-text LLM Feeds
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Point web-capable LLMs directly at the compact index (
                <code className="font-mono text-foreground">llms.txt</code>) or
                complete reference (
                <code className="font-mono text-foreground">llms-full.txt</code>
                ) covering all {TOTAL_REGISTRY_COUNT} registry items, OKLCH
                tokens, exports, and usage snippets.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="xs"
                  variant="secondary"
                  render={
                    <a
                      href={LLMS_TXT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Open llms.txt
                  <ArrowSquareOutIcon aria-hidden />
                </Button>
                <Button
                  size="xs"
                  variant="secondary"
                  render={
                    <a
                      href={LLMS_FULL_TXT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Open llms-full.txt
                  <ArrowSquareOutIcon aria-hidden />
                </Button>
                <Button
                  size="xs"
                  variant="ghost"
                  render={
                    <a
                      href={`${REPO_URL}/tree/main/skills/kumi`}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Browse on GitHub
                  <ArrowSquareOutIcon aria-hidden />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Live SKILL.md preview */}
      <section id="skill-source" className="grid gap-3">
        <h2 className="text-base font-semibold tracking-tight text-foreground">
          SKILL.md
        </h2>
        {skillMd === null ? (
          <Skeleton className="h-56 w-full rounded-lg" />
        ) : (
          <CodeHighlighted
            title="skills/kumi/SKILL.md"
            code={skillMd}
            lang="markdown"
            showCopyButton
            className="text-xs"
          />
        )}
      </section>
    </article>
  );
}
