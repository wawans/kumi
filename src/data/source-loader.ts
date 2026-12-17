const rawComponentModules = import.meta.glob<string>(
  "../../registry/kumi/ui/*.tsx",
  {
    query: "?raw",
    import: "default",
  },
);

const rawSkillModules = import.meta.glob<string>(
  "../../skills/kumi/**/*.md",
  {
    query: "?raw",
    import: "default",
  },
);

const sourceCache = new Map<string, string>();

/** Lazy-load the real registry source file for a component slug. */
export async function loadComponentSource(slug: string): Promise<string | null> {
  const cached = sourceCache.get(slug);
  if (cached !== undefined) return cached;

  const key = `../../registry/kumi/ui/${slug}.tsx`;
  const loader = rawComponentModules[key];
  if (!loader) return null;

  const source = await loader();
  sourceCache.set(slug, source);
  return source;
}

/** Lazy-load raw markdown for files under skills/kumi/. */
export async function loadSkillFile(relativePath: string): Promise<string | null> {
  const key = `../../skills/kumi/${relativePath}`;
  const loader = rawSkillModules[key];
  if (!loader) return null;
  return loader();
}
