import type { ComponentDoc } from "@/components/types";

type DocModule = {
  default: ComponentDoc;
};

const docModules = import.meta.glob<DocModule>("../pages/components/*.tsx");

const docCache = new Map<string, ComponentDoc>();

export function hasComponentDoc(slug: string): boolean {
  return `../pages/components/${slug}.tsx` in docModules;
}

export async function loadComponentDoc(
  slug: string,
): Promise<ComponentDoc | null> {
  const cached = docCache.get(slug);
  if (cached) return cached;

  const loader = docModules[`../pages/components/${slug}.tsx`];
  if (!loader) return null;

  const mod = await loader();
  docCache.set(slug, mod.default);
  return mod.default;
}
