import * as React from "react";
import {
  ArrowSquareOutIcon,
  BookOpenTextIcon,
  CopyIcon,
  CubeIcon,
  LayoutIcon,
  MoonIcon,
  SparkleIcon,
  SunIcon,
  TerminalWindowIcon,
} from "@phosphor-icons/react";

import {
  CommandPalette,
  CommandPaletteCollection,
  CommandPaletteContent,
  CommandPaletteEmpty,
  CommandPaletteFooter,
  CommandPaletteGroup,
  CommandPaletteGroupLabel,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
  CommandPaletteShortcut,
} from "@/components/ui/command-palette";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { useToastManager } from "@/components/ui/toast";
import { useTheme } from "@/components/ThemeContext";
import {
  COMPONENTS,
  GUIDES,
  LLMS_TXT_URL,
  getCategoryMeta,
  getItemPath,
} from "@/data/catalog";
import { useRouter } from "@/router";

interface PaletteItem {
  id: string;
  label: string;
  slug?: string;
  aliases?: string[];
  subtitle: string;
  keywords: string;
  badge?: string;
  kind: "guide" | "component" | "action";
  external?: boolean;
  onSelect: () => void;
}

interface PaletteGroup {
  value: string;
  items: PaletteItem[];
}

function scorePaletteItem(item: PaletteItem, rawQuery: string): number {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return 0;
  const qCompact = q.replace(/[-_\s]+/g, "");
  const label = item.label.toLowerCase();
  const labelCompact = label.replace(/[-_\s]+/g, "");
  const slug = item.slug?.toLowerCase() ?? "";
  const aliases = item.aliases?.map((a) => a.toLowerCase()) ?? [];

  if (label === q || slug === q || (qCompact && labelCompact === qCompact)) {
    return 0;
  }
  if (
    label.startsWith(q) ||
    slug.startsWith(q) ||
    (qCompact && labelCompact.startsWith(qCompact))
  ) {
    return 1;
  }
  if (aliases.some((a) => a === q)) {
    return 2;
  }
  if (
    label.includes(q) ||
    slug.includes(q) ||
    (qCompact && labelCompact.includes(qCompact))
  ) {
    return 3;
  }
  if (aliases.some((a) => a.includes(q))) {
    return 4;
  }
  return 5;
}

export interface DocsCommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DocsCommandPalette({
  open,
  onOpenChange,
}: DocsCommandPaletteProps) {
  const { navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const toastManager = useToastManager();
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const copyCommand = React.useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      toastManager.add({
        title: `Copied ${label}`,
        description: text,
        type: "success",
      });
    },
    [toastManager],
  );

  const groups = React.useMemo<PaletteGroup[]>(() => {
    const guideItems: PaletteItem[] = GUIDES.map((g) => ({
      id: `guide:${g.path}`,
      label: g.title,
      subtitle: g.description,
      keywords: `${g.title} ${g.description} guide docs`,
      kind: "guide",
      external: g.external,
      onSelect: () => {
        if (g.external && g.href) {
          window.open(g.href, "_blank", "noopener,noreferrer");
        } else {
          navigate(g.path);
        }
      },
    }));

    const componentItems: PaletteItem[] = COMPONENTS.map((c) => {
      const cat = getCategoryMeta(c.category);
      return {
        id: `component:${c.slug}`,
        label: c.title,
        slug: c.slug,
        aliases: c.aliases,
        subtitle: c.description,
        keywords: `${c.title} ${c.slug} ${cat.label} ${c.aliases.join(" ")} ${c.description}`,
        badge: c.type === "registry:block" ? "Block" : cat.label,
        kind: "component",
        onSelect: () => navigate(getItemPath(c)),
      };
    });

    const actionItems: PaletteItem[] = [
      {
        id: "action:theme",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        subtitle: "Toggle the .dark class on document root",
        keywords: "theme dark light mode appearance",
        kind: "action",
        onSelect: toggleTheme,
      },
      {
        id: "action:copy-theme",
        label: "Copy @kumi/theme install command",
        subtitle: "pnpm dlx shadcn@latest add @kumi/theme",
        keywords: "install cli theme tokens setup",
        kind: "action",
        onSelect: () =>
          copyCommand("pnpm dlx shadcn@latest add @kumi/theme", "theme CLI command"),
      },
      {
        id: "action:copy-skill",
        label: "Copy Agent Skill install command",
        subtitle: "pnpm dlx skills add wawans/kumi",
        keywords: "skills ai agent claude cursor codex llm",
        kind: "action",
        onSelect: () =>
          copyCommand("pnpm dlx skills add wawans/kumi", "Agent Skill command"),
      },
      {
        id: "action:open-llms",
        label: "Open llms.txt",
        subtitle: LLMS_TXT_URL,
        keywords: "llms txt ai catalog markdown",
        kind: "action",
        external: true,
        onSelect: () =>
          window.open(LLMS_TXT_URL, "_blank", "noopener,noreferrer"),
      },
    ];

    return [
      { value: "Guides", items: guideItems },
      { value: "Components & Blocks", items: componentItems },
      { value: "Quick Actions", items: actionItems },
    ];
  }, [navigate, theme, toggleTheme, copyCommand]);

  const rankedGroups = React.useMemo<PaletteGroup[]>(() => {
    const q = query.trim();
    if (!q) return groups;
    return groups
      .map((group, groupIndex) => {
        const scored = group.items.map((item, itemIndex) => ({
          item,
          itemIndex,
          score: scorePaletteItem(item, q),
        }));
        scored.sort((a, b) => a.score - b.score || a.itemIndex - b.itemIndex);
        const bestScore = scored[0]?.score ?? 99;
        return {
          group: { value: group.value, items: scored.map((s) => s.item) },
          bestScore,
          groupIndex,
        };
      })
      .sort((a, b) => a.bestScore - b.bestScore || a.groupIndex - b.groupIndex)
      .map((entry) => entry.group);
  }, [groups, query]);

  return (
    <CommandPalette open={open} onOpenChange={onOpenChange} shortcut>
      <CommandPaletteContent
        label="Search Kumi documentation"
        items={rankedGroups}
        value={query}
        onValueChange={setQuery}
        itemToStringValue={(item: unknown) => {
          const entry = item as PaletteItem;
          return `${entry.label} ${entry.keywords}`;
        }}
      >
        <CommandPaletteInput
          placeholder={`Search ${COMPONENTS.length} components & blocks, guides, or actions…`}
        />
        <CommandPaletteEmpty>
          No matching components or guides for “{query}”.
        </CommandPaletteEmpty>
        <CommandPaletteList>
          {(group: PaletteGroup) => (
            <CommandPaletteGroup key={group.value} items={group.items}>
              <CommandPaletteGroupLabel>{group.value}</CommandPaletteGroupLabel>
              <CommandPaletteCollection>
                {(item: PaletteItem) => (
                  <CommandPaletteItem
                    key={item.id}
                    value={item}
                    onSelect={item.onSelect}
                  >
                    {item.kind === "guide" ? (
                      item.id === "guide:/docs/skills" ? (
                        <SparkleIcon aria-hidden />
                      ) : item.id === "guide:/blocks" ? (
                        <LayoutIcon aria-hidden />
                      ) : (
                        <BookOpenTextIcon aria-hidden />
                      )
                    ) : item.kind === "component" ? (
                      <CubeIcon aria-hidden />
                    ) : item.id === "action:theme" ? (
                      theme === "dark" ? (
                        <SunIcon aria-hidden />
                      ) : (
                        <MoonIcon aria-hidden />
                      )
                    ) : item.id === "action:open-llms" ? (
                      <ArrowSquareOutIcon aria-hidden />
                    ) : item.id === "action:copy-skill" ? (
                      <TerminalWindowIcon aria-hidden />
                    ) : (
                      <CopyIcon aria-hidden />
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-medium">
                          {item.label}
                        </span>
                        {item.external && (
                          <ArrowSquareOutIcon
                            className="size-3 text-muted-foreground"
                            aria-hidden
                          />
                        )}
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {item.subtitle}
                      </p>
                    </div>

                    {item.badge && (
                      <Badge
                        variant={item.badge === "Block" ? "beta" : "neutral"}
                        className="shrink-0"
                      >
                        {item.badge}
                      </Badge>
                    )}
                    {item.id === "action:theme" && (
                      <CommandPaletteShortcut>Theme</CommandPaletteShortcut>
                    )}
                  </CommandPaletteItem>
                )}
              </CommandPaletteCollection>
            </CommandPaletteGroup>
          )}
        </CommandPaletteList>
        <CommandPaletteFooter>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              <span>Navigate</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Kbd>↵</Kbd>
              <span>Open</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <Kbd>⌘K</Kbd>
            <span>Toggle</span>
          </span>
        </CommandPaletteFooter>
      </CommandPaletteContent>
    </CommandPalette>
  );
}
