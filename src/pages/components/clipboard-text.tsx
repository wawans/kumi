import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { ClipboardText } from "@/components/ui/clipboard-text";

const doc: ComponentDoc = {
  slug: "clipboard-text",
  usage: `import { ClipboardText } from "@/components/ui/clipboard-text";

export function Example() {
  return (
    <ClipboardText
      title="Install package"
      text="pnpm dlx shadcn@latest add @kumi/button"
    />
  );
}`,
  hero: {
    description:
      "A monospace copy block with an optional title bar, secret masking toggle, and clipboard confirmation feedback.",
    layout: "padded",
    code: `import { ClipboardText } from "@/components/ui/clipboard-text";

export function ClipboardTextHero() {
  return (
    <div className="mx-auto grid w-full max-w-2xl gap-3">
      <ClipboardText
        title="Install components"
        text="pnpm dlx shadcn@latest add @kumi/button @kumi/layer-card @kumi/page-header"
      />
      <ClipboardText text="curl -s https://api-gateway.acme.dev/health | jq ." />
    </div>
  );
}`,
    render: () => (
      <div className="mx-auto grid w-full max-w-2xl gap-3">
        <ClipboardText
          title="Install components"
          text="pnpm dlx shadcn@latest add @kumi/button @kumi/layer-card @kumi/page-header"
        />
        <ClipboardText text="curl -s https://api-gateway.acme.dev/health | jq ." />
      </div>
    ),
  },
  examples: [
    {
      id: "masked-secrets",
      title: "Masked Secrets",
      description:
        "Pass masked to hide sensitive tokens behind bullets while allowing users to reveal or copy the full value.",
      layout: "padded",
      code: `<div className="mx-auto grid w-full max-w-2xl gap-3">
  <ClipboardText
    title="API Secret"
    masked
    text="kumi_live_9f8a7b6c5d4e3f2a1b0c9d8e7f6a"
  />
  <ClipboardText
    masked
    text="whsec_4a8d91c2e7f03b5a6d1c8e2f4b7a9012"
    copyLabel="Copy webhook secret"
    copiedLabel="Secret copied"
  />
</div>`,
      render: () => (
        <div className="mx-auto grid w-full max-w-2xl gap-3">
          <ClipboardText
            title="API Secret"
            masked
            text="kumi_live_9f8a7b6c5d4e3f2a1b0c9d8e7f6a"
          />
          <ClipboardText
            masked
            text="whsec_4a8d91c2e7f03b5a6d1c8e2f4b7a9012"
            copyLabel="Copy webhook secret"
            copiedLabel="Secret copied"
          />
        </div>
      ),
    },
    {
      id: "alternate-copy-payload",
      title: "Custom Copy Payload & Multiline",
      description:
        "Display a formatted prompt or summary while copying a clean command with textToCopy, or render multiline snippets.",
      layout: "padded",
      code: `<div className="mx-auto grid w-full max-w-2xl gap-3">
  <ClipboardText
    title="Shell prompt (copies command without $)"
    text="$ pnpm dlx shadcn@latest add @kumi/theme"
    textToCopy="pnpm dlx shadcn@latest add @kumi/theme"
  />
  <ClipboardText
    title="Key-Value write example"
    text={\`await env.STORE.put("session:42", payload, {
  expirationTtl: 3600,
});\`}
  />
</div>`,
      render: () => (
        <div className="mx-auto grid w-full max-w-2xl gap-3">
          <ClipboardText
            title="Shell prompt (copies command without $)"
            text="$ pnpm dlx shadcn@latest add @kumi/theme"
            textToCopy="pnpm dlx shadcn@latest add @kumi/theme"
          />
          <ClipboardText
            title="Key-Value write example"
            text={`await env.STORE.put("session:42", payload, {\n  expirationTtl: 3600,\n});`}
          />
        </div>
      ),
    },
  ],
  exports: ["ClipboardText"],
  api: [
    {
      name: "ClipboardText",
      description:
        "Monospace copy surface wrapping a native <div> element with optional header strip, masking toggle, and live-region copy status.",
      props: [
        {
          name: "text",
          type: "string",
          description:
            "Monospace text displayed inside the block. Also used as the clipboard payload unless textToCopy is set.",
        },
        {
          name: "textToCopy",
          type: "string",
          description:
            "Optional alternate string copied to the clipboard instead of the displayed text.",
        },
        {
          name: "masked",
          type: "boolean",
          default: "false",
          description:
            "Hides the displayed text behind bullets and adds an eye toggle button to reveal or hide the value.",
        },
        {
          name: "title",
          type: "string",
          description:
            "Optional header label rendered above the content area. When present, action buttons appear in the header bar.",
        },
        {
          name: "copyLabel",
          type: "string",
          default: '"Copy to clipboard"',
          description:
            "Accessible label applied to the copy button before the value is copied.",
        },
        {
          name: "copiedLabel",
          type: "string",
          default: '"Copied"',
          description:
            "Feedback label and polite screen-reader announcement displayed for 1.8 seconds after copying.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes merged onto the root container.",
        },
      ],
    },
  ],
  notes: [
    "Clipboard writes use navigator.clipboard.writeText with an automatic textarea fallback so copying still works in restricted or non-HTTPS contexts.",
    "Copying writes the full unmasked payload even when masked is enabled, so users can copy secrets without exposing them on screen.",
    "An invisible aria-live=\"polite\" region announces copiedLabel to assistive technologies, and the reveal toggle sets aria-pressed.",
    "Use ClipboardText for standalone commands, tokens, or multiline snippets; reach for InlineCopyText when embedding short copyable values inside prose or table cells.",
  ],
};

export default doc;
