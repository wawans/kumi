import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const doc: ComponentDoc = {
  slug: "avatar",
  usage: `import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function Example() {
  return (
    <Avatar>
      <AvatarImage src="https://i.pravatar.cc/72?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}`,
  hero: {
    description:
      "User profile circle built on Base UI Avatar with automatic image-loading fallbacks and sm, base, and lg sizes.",
    code: `<div className="flex flex-wrap items-center gap-3">
  <Avatar size="sm">
    <AvatarImage src="https://i.pravatar.cc/72?img=32" alt="Maya Patel" />
    <AvatarFallback>MP</AvatarFallback>
  </Avatar>
  <Avatar size="base">
    <AvatarImage src="https://i.pravatar.cc/72?img=12" alt="Ada Lovelace" />
    <AvatarFallback>AL</AvatarFallback>
  </Avatar>
  <Avatar size="lg">
    <AvatarImage src="https://i.pravatar.cc/72?img=47" alt="David Kim" />
    <AvatarFallback>DK</AvatarFallback>
  </Avatar>
</div>`,
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <Avatar size="sm">
          <AvatarImage src="https://i.pravatar.cc/72?img=32" alt="Maya Patel" />
          <AvatarFallback>MP</AvatarFallback>
        </Avatar>
        <Avatar size="base">
          <AvatarImage src="https://i.pravatar.cc/72?img=12" alt="Ada Lovelace" />
          <AvatarFallback>AL</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src="https://i.pravatar.cc/72?img=47" alt="David Kim" />
          <AvatarFallback>DK</AvatarFallback>
        </Avatar>
      </div>
    ),
  },
  examples: [
    {
      id: "fallbacks",
      title: "Initials Fallback",
      description:
        "AvatarFallback displays automatically when no image is provided or if the image URL fails to load.",
      code: `<div className="flex items-center gap-3">
  <Avatar size="sm">
    <AvatarFallback>GR</AvatarFallback>
  </Avatar>
  <Avatar size="base">
    <AvatarImage src="/missing-avatar.png" alt="Unavailable portrait" />
    <AvatarFallback>HL</AvatarFallback>
  </Avatar>
  <Avatar size="lg">
    <AvatarFallback>KM</AvatarFallback>
  </Avatar>
</div>`,
      render: () => (
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            <AvatarFallback>GR</AvatarFallback>
          </Avatar>
          <Avatar size="base">
            <AvatarImage src="/missing-avatar.png" alt="Unavailable portrait" />
            <AvatarFallback>HL</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>KM</AvatarFallback>
          </Avatar>
        </div>
      ),
    },
    {
      id: "stacked-group",
      title: "Stacked Team Group",
      description:
        "Overlap multiple avatars with negative spacing and a matching surface ring to summarize collaborators.",
      code: `<div className="flex items-center gap-3">
  <div className="flex -space-x-2">
    <Avatar className="ring-2 ring-card">
      <AvatarImage src="https://i.pravatar.cc/72?img=12" alt="Ada Lovelace" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
    <Avatar className="ring-2 ring-card">
      <AvatarImage src="https://i.pravatar.cc/72?img=32" alt="Maya Patel" />
      <AvatarFallback>MP</AvatarFallback>
    </Avatar>
    <Avatar className="ring-2 ring-card">
      <AvatarFallback>GR</AvatarFallback>
    </Avatar>
    <Avatar className="ring-2 ring-card">
      <AvatarFallback>+4</AvatarFallback>
    </Avatar>
  </div>
  <span className="text-xs text-muted-foreground">7 members online</span>
</div>`,
      render: () => (
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <Avatar className="ring-2 ring-card">
              <AvatarImage
                src="https://i.pravatar.cc/72?img=12"
                alt="Ada Lovelace"
              />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
            <Avatar className="ring-2 ring-card">
              <AvatarImage
                src="https://i.pravatar.cc/72?img=32"
                alt="Maya Patel"
              />
              <AvatarFallback>MP</AvatarFallback>
            </Avatar>
            <Avatar className="ring-2 ring-card">
              <AvatarFallback>GR</AvatarFallback>
            </Avatar>
            <Avatar className="ring-2 ring-card">
              <AvatarFallback>+4</AvatarFallback>
            </Avatar>
          </div>
          <span className="text-xs text-muted-foreground">7 members online</span>
        </div>
      ),
    },
  ],
  exports: ["Avatar", "AvatarImage", "AvatarFallback", "avatarVariants"],
  api: [
    {
      name: "Avatar",
      description: "Circular root container wrapping @base-ui/react/avatar Root.",
      props: [
        {
          name: "size",
          type: '"sm" | "base" | "lg"',
          default: '"base"',
          description: "Sets avatar dimensions and fallback text scale (28px, 36px, or 44px).",
        },
        {
          name: "className",
          type: "string",
          description: "Optional class overrides (for example, ring-2 ring-card in stacked groups).",
        },
      ],
    },
    {
      name: "AvatarImage",
      description: "Image element wrapping Base UI Avatar.Image; hidden automatically until loaded.",
      props: [
        {
          name: "src",
          type: "string",
          description: "Image URL to render inside the circular frame.",
        },
        {
          name: "alt",
          type: "string",
          description: "Accessible description of the person or entity pictured.",
        },
        {
          name: "onLoadingStatusChange",
          type: '(status: "idle" | "loading" | "loaded" | "error") => void',
          description: "Notifies when the image finishes loading or fails.",
        },
      ],
    },
    {
      name: "AvatarFallback",
      description: "Fallback initials or icon shown while loading or when AvatarImage cannot load.",
      props: [
        {
          name: "delay",
          type: "number",
          description: "Optional delay in milliseconds before showing the fallback to prevent flashes on fast connections.",
        },
        {
          name: "children",
          type: "React.ReactNode",
          description: "Initials (typically two characters) or a fallback icon.",
        },
      ],
    },
  ],
  notes: [
    "Always include meaningful `alt` text on `AvatarImage` when the avatar stands alone, or `alt=\"\"` when the person's name is rendered right beside it.",
    "Base UI waits for the image to load before showing `AvatarImage`, smoothly falling back to `AvatarFallback` on broken URLs.",
    "Use `delay` on `AvatarFallback` (for example `delay={200}`) when rendering fast local images so initials do not flicker before the photo paints.",
    "When overlapping avatars in a row, add `ring-2 ring-card` (or the enclosing surface token) so each circle separates cleanly in both light and dark themes.",
  ],
};

export default doc;
