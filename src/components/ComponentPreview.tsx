import * as React from "react";
import {
  ArrowCounterClockwiseIcon,
  ArrowsOutSimpleIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  EyeIcon,
} from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { CodeHighlighted } from "@/components/ui/code-highlighted";
import { LayerDialog } from "@/components/ui/layer-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface ComponentPreviewProps {
  title?: string;
  code: string;
  render: () => React.ReactNode;
  layout?: "default" | "padded" | "flush";
  expandable?: boolean;
  className?: string;
}

export function ComponentPreview({
  title,
  code,
  render,
  layout = "default",
  expandable = false,
  className,
}: ComponentPreviewProps) {
  const [tab, setTab] = React.useState<string>("preview");
  const [resetKey, setResetKey] = React.useState(0);
  const [copied, setCopied] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
    } catch {
      const ta = document.createElement("textarea");
      ta.value = code.trim();
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      data-slot="component-preview"
      className={cn(
        "overflow-hidden rounded-lg bg-card ring-1 ring-border",
        className,
      )}
    >
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))} className="gap-0">
        <div className="flex items-center justify-between gap-2 border-b border-border bg-elevated px-3 py-1.5">
          <TabsList variant="default" size="sm">
            <TabsTrigger value="preview">
              <EyeIcon className="size-3.5" aria-hidden />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code">
              <CodeIcon className="size-3.5" aria-hidden />
              Code
            </TabsTrigger>
          </TabsList>

          <div className="flex items-center gap-1">
            {tab === "preview" && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                shape="square"
                onClick={() => setResetKey((k) => k + 1)}
                aria-label="Reset preview state"
                title="Reset preview state"
              >
                <ArrowCounterClockwiseIcon aria-hidden />
              </Button>
            )}
            {expandable && tab === "preview" && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                shape="square"
                onClick={() => setExpanded(true)}
                aria-label="Expand preview"
                title="Expand preview"
              >
                <ArrowsOutSimpleIcon aria-hidden />
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={handleCopy}
              aria-label={copied ? "Copied code" : "Copy code"}
              className="gap-1 text-xs"
            >
              {copied ? (
                <>
                  <CheckIcon
                    className="text-success-tint-foreground"
                    aria-hidden
                  />
                  Copied
                </>
              ) : (
                <>
                  <CopyIcon aria-hidden />
                  Copy
                </>
              )}
            </Button>
          </div>
        </div>

        <TabsContent value="preview" className="mt-0">
          <div
            key={resetKey}
            className={cn(
              "w-full",
              layout === "default" &&
                "flex min-h-[140px] flex-wrap items-center justify-center gap-3 p-6",
              layout === "padded" && "grid gap-4 p-6",
              layout === "flush" && "overflow-hidden p-0",
            )}
          >
            {render()}
          </div>
        </TabsContent>

        <TabsContent value="code" className="mt-0">
          <CodeHighlighted
            code={code}
            lang="tsx"
            variant="plain"
            showLineNumbers
            className="max-h-[420px] overflow-y-auto text-xs"
          />
        </TabsContent>
      </Tabs>

      {expandable && (
        <LayerDialog.Root open={expanded} onOpenChange={setExpanded}>
          <LayerDialog.Content size="xl" className="sm:max-w-5xl">
            <LayerDialog.Title>{title ?? "Expanded Preview"}</LayerDialog.Title>
            <LayerDialog.Description>
              Full-width interactive preview. Press Esc to close.
            </LayerDialog.Description>
            <LayerDialog.Body className="p-0">
              <div className={cn(layout === "flush" ? "p-2" : "p-6")}>
                {render()}
              </div>
            </LayerDialog.Body>
          </LayerDialog.Content>
        </LayerDialog.Root>
      )}
    </div>
  );
}
