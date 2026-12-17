"use client";

import * as React from "react";
import { XIcon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

export interface TagInputProps
  extends Omit<
    React.ComponentProps<"div">,
    "defaultValue" | "onChange" | "children" | "id"
  > {
  id?: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  maxTags?: number;
  allowDuplicates?: boolean;
  /** Return false to reject a candidate tag before adding. */
  validateValue?: (value: string) => boolean;
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false";
}

/**
 * TagInput (custom composition): token editing control styled like Input.
 * Press Enter or comma to add tags, Backspace on an empty input to remove the
 * last tag, or paste comma/newline-separated values. Emits one hidden input
 * per tag when `name` is set so `FormData.getAll(name)` returns `string[]`.
 */
function TagInput({
  id,
  value,
  defaultValue = [],
  onValueChange,
  placeholder = "Add tag…",
  disabled = false,
  readOnly = false,
  required = false,
  maxTags,
  allowDuplicates = false,
  validateValue,
  name,
  className,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TagInputProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  const tags = value ?? internal;
  const setTags = (next: string[]) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const atLimit = maxTags !== undefined && tags.length >= maxTags;
  const locked = disabled || readOnly;

  const commit = (raw: string) => {
    if (locked) return;
    const parts = raw
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;

    const next = [...tags];
    for (const item of parts) {
      if (maxTags !== undefined && next.length >= maxTags) break;
      if (!allowDuplicates && next.includes(item)) continue;
      if (validateValue && !validateValue(item)) continue;
      next.push(item);
    }
    if (next.length !== tags.length) setTags(next);
    setDraft("");
  };

  const removeAt = (index: number) => {
    if (locked) return;
    setTags(tags.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (locked) return;
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit(draft);
    } else if (e.key === "Backspace" && draft === "" && tags.length > 0) {
      e.preventDefault();
      removeAt(tags.length - 1);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (locked) return;
    const pasted = e.clipboardData.getData("text");
    if (/[,\n]/.test(pasted)) {
      e.preventDefault();
      commit(pasted);
    }
  };

  return (
    <div
      data-slot="tag-input"
      data-disabled={disabled || undefined}
      data-readonly={readOnly || undefined}
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1.5 text-sm text-foreground ring-1 ring-input transition-[color,box-shadow] focus-within:ring-[1.5px] focus-within:ring-ring/50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 has-[input[aria-invalid=true]]:ring-destructive has-[input[aria-invalid=true]]:focus-within:ring-destructive/50",
        className,
      )}
      {...props}
    >
      {tags.map((tag, idx) => (
        <span
          key={`${tag}-${idx}`}
          data-slot="tag-input-chip"
          className="inline-flex max-w-full items-center gap-1 rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-foreground ring-1 ring-border"
        >
          <span className="truncate">{tag}</span>
          {!readOnly && (
            <button
              type="button"
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation();
                removeAt(idx);
              }}
              aria-label={`Remove ${tag}`}
              className="inline-flex size-3.5 shrink-0 cursor-pointer items-center justify-center rounded-xs text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[1.5px] focus-visible:ring-ring/50 [&_svg]:size-3"
            >
              <XIcon aria-hidden />
            </button>
          )}
        </span>
      ))}
      <input
        ref={inputRef}
        id={id}
        type="text"
        value={draft}
        disabled={disabled || atLimit}
        readOnly={readOnly}
        required={required && tags.length === 0}
        placeholder={tags.length === 0 ? placeholder : atLimit ? "" : placeholder}
        aria-label={ariaLabel ?? "Add tag"}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        onBlur={() => {
          if (draft.trim()) commit(draft);
        }}
        className="min-w-20 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
      />
      {name &&
        tags.map((tag, idx) => (
          <input key={`${tag}-hidden-${idx}`} type="hidden" name={name} value={tag} />
        ))}
    </div>
  );
}

export { TagInput };
