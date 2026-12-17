# Kumi Composition Patterns

## 1. Base UI `render` Prop (Never `asChild`)

Base UI replaces Radix's `asChild` with `render`:

```tsx
// Link styled as a Button
<Button variant="primary" render={<a href="/docs/installation" />}>
  Get started
</Button>

// Trigger using a Kumi Button
<LayerDialog.Trigger render={<Button variant="secondary" />}>
  Edit cluster
</LayerDialog.Trigger>
```

## 2. Form Composition with `Field`

Wrap inputs in `Field` so labels, descriptions, and errors bind automatically via Base UI `Field.Root`:

```tsx
<Field
  label="Cluster name"
  description="Lowercase letters, numbers, and hyphens only."
  error={hasError ? "Name is already taken." : undefined}
  required
>
  <Input placeholder="prod-us-east-1" aria-invalid={hasError} />
</Field>
```

## 3. `LayerDialog` vs `Dialog`

- Use **`LayerDialog`** for structured forms, scrollable content, and confirmation flows:
  - `LayerDialog.Body` automatically wraps children in `ScrollArea` and pins the header/footer.
  - `LayerDialog.Actions` sits in the recessed outer shell below the white card surface, automatically rendering a dismiss button alongside your single primary `<LayerDialog.Action>`.
  - Use `LayerDialog.Alert` for destructive/critical actions (`role="alertdialog"`, blocks backdrop dismiss).
  - Pass `dismissDisabled={isSaving}` to prevent accidental closing while an async mutation runs.

## 4. Destructive Confirmation (`DeleteResourceDialog`)

Use `DeleteResourceDialog` (alias `DeleteResource`) instead of hand-rolling confirmation modals:

```tsx
<DeleteResourceDialog
  open={open}
  onOpenChange={setOpen}
  resourceType="cluster"
  resourceName="prod-us-east-1"
  isDeleting={deleting}
  errorMessage={error}
  onConfirm={handleDelete}
/>
```

It automatically renders an `InlineCopyText` copy pill next to the confirmation token, disables submission until matched, and locks dismissal while `isDeleting` is true.

## 5. App-Root Providers

Mount these once near your app entry (`src/main.tsx`):

```tsx
<ToastProvider>
  <TooltipProvider delay={250}>
    <ShikiProvider languages={["tsx", "typescript", "bash", "json"]}>
      <App />
    </ShikiProvider>
  </TooltipProvider>
</ToastProvider>
```

- `useToastManager().add({ title, description, type: "success" })` works anywhere inside `ToastProvider`.
- `ShikiProvider` shares a single WASM-free JS-engine Shiki highlighter across all `CodeHighlighted` blocks.

## 6. Tabs Active State & Indicator

Base UI marks active tabs with `data-active` (not `data-selected`). Kumi's `TabsList` supports `variant="default" | "outline" | "underline"` and animates its indicator automatically via `BaseTabs.Indicator`.

## 7. Table of Contents with Scrollspy

```tsx
const { activeId, selectSection } = useTableOfContentsActiveId({
  ids: ["overview", "installation", "api-reference"],
  offset: 72,
});
```

Pass `trackHash: false` if your router manages the URL hash.
