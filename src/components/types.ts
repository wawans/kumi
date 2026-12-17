import type * as React from "react";

export type CategoryId =
  | "inputs-forms"
  | "selection-search"
  | "layout-surfaces"
  | "navigation"
  | "overlays-actions"
  | "data-feedback"
  | "utilities-code"
  | "blocks";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  description: string;
}

export interface ComponentCatalogItem {
  slug: string;
  title: string;
  description: string;
  type: "registry:ui" | "registry:block";
  category: CategoryId;
  dependencies: string[];
  registryDependencies: string[];
  sourceFile: string;
  aliases: string[];
}

export interface GuideItem {
  path: string;
  title: string;
  description: string;
  external?: boolean;
  href?: string;
}

export interface ComponentExample {
  /** Anchor ID for TableOfContents (e.g. "variants", "with-field"). */
  id: string;
  /** Short section title (e.g. "Variants", "Disabled & Invalid"). */
  title: string;
  /** Optional 1-2 sentence explanation above the preview. */
  description?: string;
  /** Copyable TSX snippet displayed in the Code tab. */
  code: string;
  /** Live interactive demo component or render function. */
  render: () => React.ReactNode;
  /** Frame style: default (centered/flex), padded (grid/stack), flush (full-bleed workspace). */
  layout?: "default" | "padded" | "flush";
  /** Allow expanding dense blocks into a fullscreen modal preview. */
  expandable?: boolean;
}

export interface PropDef {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface ComponentApiSection {
  /** Component or sub-component symbol name (e.g. "Button", "LayerDialog.Content"). */
  name: string;
  /** Optional short summary of the exported symbol or base element. */
  description?: string;
  props: PropDef[];
}

export interface ComponentDoc {
  slug: string;
  /** Minimal import + basic JSX snippet for the Usage section. */
  usage: string;
  /** Hero example shown in the Preview section (first interactive showcase). */
  hero: Omit<ComponentExample, "id" | "title"> & { title?: string };
  /** Additional focused examples (variants, sizes, states, compositions). */
  examples: ComponentExample[];
  /** Exported symbol names shown as quick pills in API Reference. */
  exports?: string[];
  /** One or more prop tables verified against registry/kumi/ui/<slug>.tsx. */
  api: ComponentApiSection[];
  /** Accessibility, keyboard, Base UI `render` prop, and composition notes. */
  notes: string[];
}
