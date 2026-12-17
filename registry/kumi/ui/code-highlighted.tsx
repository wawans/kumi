"use client";

import * as React from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";
import { cva, type VariantProps } from "class-variance-authority";
import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { bundledLanguages, type BundledLanguage } from "shiki/langs";
import { bundledThemes } from "shiki/themes";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/* Singleton JS-engine highlighter (zero WASM) ------------------------------ */

const LIGHT_THEME = "github-light";
const DARK_THEME = "vesper";

const LANG_ALIASES: Record<string, BundledLanguage> = {
  ts: "typescript",
  js: "javascript",
  sh: "bash",
  shell: "bash",
  yml: "yaml",
  md: "markdown",
  py: "python",
};

function normalizeLang(lang: string): BundledLanguage | null {
  const key = lang.toLowerCase();
  const mapped = LANG_ALIASES[key] ?? (key as BundledLanguage);
  return mapped in bundledLanguages ? mapped : null;
}

let sharedHighlighterPromise: Promise<HighlighterCore> | null = null;
const loadedLangs = new Set<string>();

async function getSharedHighlighter(): Promise<HighlighterCore> {
  if (!sharedHighlighterPromise) {
    sharedHighlighterPromise = (async () => {
      const [lightTheme, darkTheme] = await Promise.all([
        bundledThemes[LIGHT_THEME](),
        bundledThemes[DARK_THEME](),
      ]);
      return createHighlighterCore({
        themes: [lightTheme.default, darkTheme.default],
        langs: [],
        engine: createJavaScriptRegexEngine(),
      });
    })().catch((err) => {
      sharedHighlighterPromise = null;
      throw err;
    });
  }
  return sharedHighlighterPromise;
}

async function ensureLanguagesLoaded(
  highlighter: HighlighterCore,
  langs: string[],
): Promise<void> {
  const missing = langs
    .map(normalizeLang)
    .filter((l): l is BundledLanguage => l !== null && !loadedLangs.has(l));

  if (missing.length === 0) return;

  const unique = Array.from(new Set(missing));
  const modules = await Promise.all(
    unique.map((lang) => bundledLanguages[lang]()),
  );
  await highlighter.loadLanguage(...modules.map((m) => m.default));
  for (const lang of unique) loadedLangs.add(lang);
}

/* Context & hook ----------------------------------------------------------- */

export interface CodeHighlightedLabels {
  copy?: string;
  copied?: string;
}

export interface ShikiToken {
  content: string;
  lightColor?: string;
  darkColor?: string;
}

interface ShikiContextValue {
  highlighter: HighlighterCore | null;
  isLoading: boolean;
  isReady: boolean;
  error: Error | null;
  labels?: CodeHighlightedLabels;
  version: number;
  ensureLang: (lang: string) => void;
}

const ShikiContext = React.createContext<ShikiContextValue | null>(null);

export interface ShikiProviderProps {
  /** Shiki language identifiers to preload (e.g. ["tsx", "typescript", "bash", "json"]). */
  languages?: string[];
  /** Provider-wide localized copy button labels. */
  labels?: CodeHighlightedLabels;
  children: React.ReactNode;
}

/**
 * ShikiProvider initializes and shares a single WASM-free Shiki JS-engine
 * highlighter across all descendant `CodeHighlighted` blocks.
 */
function ShikiProvider({
  languages = [],
  labels,
  children,
}: ShikiProviderProps) {
  const [highlighter, setHighlighter] = React.useState<HighlighterCore | null>(
    null,
  );
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);
  const [version, setVersion] = React.useState(0);

  const langsKey = languages.join(",");

  React.useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    getSharedHighlighter()
      .then(async (hl) => {
        await ensureLanguagesLoaded(hl, languages);
        if (!cancelled) {
          setHighlighter(hl);
          setVersion((v) => v + 1);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [langsKey]);

  const ensureLang = React.useCallback((lang: string) => {
    const normalized = normalizeLang(lang);
    if (!normalized || loadedLangs.has(normalized)) return;
    getSharedHighlighter()
      .then((hl) => ensureLanguagesLoaded(hl, [normalized]))
      .then(() => setVersion((v) => v + 1))
      .catch(() => {});
  }, []);

  const value = React.useMemo<ShikiContextValue>(
    () => ({
      highlighter,
      isLoading,
      isReady: highlighter !== null && !isLoading,
      error,
      labels,
      version,
      ensureLang,
    }),
    [highlighter, isLoading, error, labels, version, ensureLang],
  );

  return (
    <ShikiContext.Provider value={value}>
      <style>{`[data-slot="code-token"]{color:var(--shiki-light)}.dark [data-slot="code-token"]{color:var(--shiki-dark)}`}</style>
      {children}
    </ShikiContext.Provider>
  );
}

function useShikiHighlighter() {
  const ctx = React.useContext(ShikiContext);
  const [fallbackHl, setFallbackHl] = React.useState<HighlighterCore | null>(
    null,
  );
  const [fallbackVersion, setFallbackVersion] = React.useState(0);
  const [fallbackError, setFallbackError] = React.useState<Error | null>(null);

  React.useEffect(() => {
    if (ctx) return;
    let cancelled = false;
    getSharedHighlighter()
      .then((hl) => {
        if (!cancelled) {
          setFallbackHl(hl);
          setFallbackVersion((v) => v + 1);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setFallbackError(err instanceof Error ? err : new Error(String(err)));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [ctx]);

  const highlighter = ctx ? ctx.highlighter : fallbackHl;
  const version = ctx ? ctx.version : fallbackVersion;

  const ensureLang = React.useCallback(
    (lang: string) => {
      if (ctx) {
        ctx.ensureLang(lang);
        return;
      }
      const normalized = normalizeLang(lang);
      if (!normalized || loadedLangs.has(normalized)) return;
      getSharedHighlighter()
        .then((hl) => ensureLanguagesLoaded(hl, [normalized]))
        .then(() => setFallbackVersion((v) => v + 1))
        .catch(() => {});
    },
    [ctx],
  );

  const highlightTokens = React.useCallback(
    (code: string, lang: string): ShikiToken[][] | null => {
      void version;
      if (!highlighter) return null;
      const normalized = normalizeLang(lang);
      if (!normalized || !loadedLangs.has(normalized)) return null;

      try {
        const result = highlighter.codeToTokens(code, {
          lang: normalized,
          themes: { light: LIGHT_THEME, dark: DARK_THEME },
          defaultColor: false,
        });
        return result.tokens.map((line) =>
          line.map((tok) => {
            const style = tok.htmlStyle ?? {};
            return {
              content: tok.content,
              lightColor: style["--shiki-light"],
              darkColor: style["--shiki-dark"],
            };
          }),
        );
      } catch {
        return null;
      }
    },
    [highlighter, version],
  );

  return {
    highlightTokens,
    ensureLang,
    isLoading: ctx ? ctx.isLoading : fallbackHl === null && fallbackError === null,
    isReady: ctx ? ctx.isReady : fallbackHl !== null,
    error: ctx ? ctx.error : fallbackError,
    labels: ctx?.labels,
    hasProvider: ctx !== null,
  };
}

/* CodeHighlighted component ------------------------------------------------ */

const codeHighlightedVariants = cva("relative overflow-hidden font-mono text-xs", {
  variants: {
    variant: {
      default: "rounded-lg bg-card text-card-foreground ring-1 ring-border",
      plain: "bg-transparent text-foreground",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface CodeHighlightedProps
  extends Omit<React.ComponentProps<"div">, "className" | "children">,
    VariantProps<typeof codeHighlightedVariants> {
  className?: string;
  /** Source code string to highlight. */
  code: string;
  /** Language identifier (e.g. "tsx", "typescript", "bash", "json", "css"). */
  lang: string;
  /** Optional header title (e.g. filename). */
  title?: string;
  /** Show 1-indexed line numbers along the left gutter. */
  showLineNumbers?: boolean;
  /** 1-indexed line numbers to highlight. */
  highlightLines?: number[];
  /** Show a copy-to-clipboard button. */
  showCopyButton?: boolean;
  /** Per-instance localized copy button labels. */
  labels?: CodeHighlightedLabels;
}

/**
 * Syntax-highlighted code block powered by `shiki/core` + JS regex engine
 * (no WASM). Uses `github-light` in light mode and `vesper` in dark mode,
 * works inside `<ShikiProvider>` or standalone, and renders plain monospace
 * text cleanly while grammars load.
 */
function CodeHighlighted({
  code,
  lang,
  variant = "default",
  title,
  showLineNumbers = false,
  highlightLines,
  showCopyButton = false,
  labels,
  className,
  ...props
}: CodeHighlightedProps) {
  const { highlightTokens, ensureLang, labels: providerLabels, hasProvider } =
    useShikiHighlighter();
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    ensureLang(lang);
  }, [lang, ensureLang]);

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const trimmed = code.replace(/\n$/, "");
  const tokens = highlightTokens(trimmed, lang);
  const rawLines = React.useMemo(() => trimmed.split("\n"), [trimmed]);
  const highlightedSet = React.useMemo(
    () => new Set(highlightLines ?? []),
    [highlightLines],
  );

  const copyLabel = labels?.copy ?? providerLabels?.copy ?? "Copy";
  const copiedLabel = labels?.copied ?? providerLabels?.copied ?? "Copied";

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(trimmed);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      if (typeof document === "undefined") return;
      const ta = document.createElement("textarea");
      ta.value = trimmed;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const lineCount = tokens ? tokens.length : rawLines.length;

  return (
    <div
      data-slot="code-highlighted"
      data-variant={variant ?? "default"}
      data-lang={lang}
      className={cn(codeHighlightedVariants({ variant }), className)}
      {...props}
    >
      {!hasProvider && (
        <style>{`[data-slot="code-token"]{color:var(--shiki-light)}.dark [data-slot="code-token"]{color:var(--shiki-dark)}`}</style>
      )}
      {title && (
        <div
          data-slot="code-highlighted-header"
          className="flex items-center justify-between border-b border-border bg-elevated px-3 py-1.5 font-sans text-xs font-medium text-muted-foreground"
        >
          <span>{title}</span>
          {showCopyButton && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={handleCopy}
              aria-label={copied ? copiedLabel : copyLabel}
              className="gap-1 text-xs"
            >
              {copied ? (
                <>
                  <CheckIcon
                    className="text-success-tint-foreground"
                    aria-hidden
                  />
                  {copiedLabel}
                </>
              ) : (
                <>
                  <CopyIcon aria-hidden />
                  {copyLabel}
                </>
              )}
            </Button>
          )}
        </div>
      )}

      <div className="relative">
        {showCopyButton && !title && (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            shape="square"
            onClick={handleCopy}
            aria-label={copied ? copiedLabel : copyLabel}
            title={copied ? copiedLabel : copyLabel}
            className="absolute top-2 right-2 z-10 bg-card/80 backdrop-blur-xs"
          >
            {copied ? (
              <CheckIcon className="text-success-tint-foreground" aria-hidden />
            ) : (
              <CopyIcon aria-hidden />
            )}
          </Button>
        )}

        <pre className="overflow-x-auto py-3 leading-relaxed">
          <code className="grid min-w-full">
            {Array.from({ length: lineCount }, (_, idx) => {
              const lineNumber = idx + 1;
              const isHighlighted = highlightedSet.has(lineNumber);
              const lineTokens = tokens?.[idx];

              return (
                <span
                  key={lineNumber}
                  data-line={lineNumber}
                  data-highlighted={isHighlighted || undefined}
                  className={cn(
                    "flex px-3.5",
                    isHighlighted &&
                      "border-l-2 border-primary bg-[var(--code-highlight-bg,var(--info-tint))] pl-[12px]",
                  )}
                >
                  {showLineNumbers && (
                    <span
                      aria-hidden="true"
                      className="mr-4 inline-block w-6 shrink-0 text-right text-muted-foreground/60 tabular-nums select-none"
                    >
                      {lineNumber}
                    </span>
                  )}
                  <span className="min-w-0 flex-1 whitespace-pre">
                    {lineTokens
                      ? lineTokens.length === 0
                        ? "\n"
                        : lineTokens.map((tok, tIdx) => (
                            <span
                              key={tIdx}
                              data-slot="code-token"
                              style={
                                {
                                  "--shiki-light": tok.lightColor,
                                  "--shiki-dark": tok.darkColor,
                                } as React.CSSProperties
                              }
                            >
                              {tok.content}
                            </span>
                          ))
                      : rawLines[idx] || "\n"}
                  </span>
                </span>
              );
            })}
          </code>
        </pre>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}

export {
  ShikiProvider,
  CodeHighlighted,
  useShikiHighlighter,
  codeHighlightedVariants,
};
