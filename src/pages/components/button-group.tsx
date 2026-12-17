import * as React from "react";
import {
  CaretDownIcon,
  CopyIcon,
  DownloadSimpleIcon,
  ListBulletsIcon,
  SquaresFourIcon,
  TableIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

function ViewSwitcherDemo() {
  const [view, setView] = React.useState<"grid" | "list" | "table">("grid");

  return (
    <div className="flex flex-col items-center gap-2">
      <ButtonGroup aria-label="Display mode">
        <Button
          variant={view === "grid" ? "primary" : "secondary"}
          size="sm"
          icon={<SquaresFourIcon aria-hidden />}
          aria-pressed={view === "grid"}
          onClick={() => setView("grid")}
        >
          Grid
        </Button>
        <Button
          variant={view === "list" ? "primary" : "secondary"}
          size="sm"
          icon={<ListBulletsIcon aria-hidden />}
          aria-pressed={view === "list"}
          onClick={() => setView("list")}
        >
          List
        </Button>
        <Button
          variant={view === "table" ? "primary" : "secondary"}
          size="sm"
          icon={<TableIcon aria-hidden />}
          aria-pressed={view === "table"}
          onClick={() => setView("table")}
        >
          Table
        </Button>
      </ButtonGroup>
      <span className="text-xs text-muted-foreground">
        Active view: <strong className="font-medium text-foreground">{view}</strong>
      </span>
    </div>
  );
}

function FormattingToolbarDemo() {
  const [active, setActive] = React.useState<string[]>(["bold"]);

  const toggle = (key: string) => {
    setActive((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  return (
    <ButtonGroup aria-label="Text formatting">
      <Button
        variant={active.includes("bold") ? "primary" : "secondary"}
        shape="square"
        size="sm"
        aria-label="Bold"
        aria-pressed={active.includes("bold")}
        onClick={() => toggle("bold")}
      >
        <TextBIcon aria-hidden />
      </Button>
      <Button
        variant={active.includes("italic") ? "primary" : "secondary"}
        shape="square"
        size="sm"
        aria-label="Italic"
        aria-pressed={active.includes("italic")}
        onClick={() => toggle("italic")}
      >
        <TextItalicIcon aria-hidden />
      </Button>
      <Button
        variant={active.includes("underline") ? "primary" : "secondary"}
        shape="square"
        size="sm"
        aria-label="Underline"
        aria-pressed={active.includes("underline")}
        onClick={() => toggle("underline")}
      >
        <TextUnderlineIcon aria-hidden />
      </Button>
    </ButtonGroup>
  );
}

const doc: ComponentDoc = {
  slug: "button-group",
  usage: `import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

export function Example() {
  return (
    <ButtonGroup aria-label="Time range">
      <Button size="sm">Day</Button>
      <Button size="sm">Week</Button>
      <Button size="sm">Month</Button>
    </ButtonGroup>
  );
}`,
  hero: {
    description:
      "Join related buttons along shared edges with automatic corner rounding and focus layering.",
    code: `function ViewSwitcherDemo() {
  const [view, setView] = React.useState<"grid" | "list" | "table">("grid");

  return (
    <ButtonGroup aria-label="Display mode">
      <Button
        variant={view === "grid" ? "primary" : "secondary"}
        size="sm"
        icon={<SquaresFourIcon aria-hidden />}
        aria-pressed={view === "grid"}
        onClick={() => setView("grid")}
      >
        Grid
      </Button>
      <Button
        variant={view === "list" ? "primary" : "secondary"}
        size="sm"
        icon={<ListBulletsIcon aria-hidden />}
        aria-pressed={view === "list"}
        onClick={() => setView("list")}
      >
        List
      </Button>
      <Button
        variant={view === "table" ? "primary" : "secondary"}
        size="sm"
        icon={<TableIcon aria-hidden />}
        aria-pressed={view === "table"}
        onClick={() => setView("table")}
      >
        Table
      </Button>
    </ButtonGroup>
  );
}`,
    render: () => <ViewSwitcherDemo />,
  },
  examples: [
    {
      id: "icon-controls",
      title: "Icon Button Group",
      description:
        "Combine square icon buttons into a compact formatting or utility cluster.",
      code: `<ButtonGroup aria-label="Text formatting">
  <Button shape="square" size="sm" aria-label="Bold">
    <TextBIcon aria-hidden />
  </Button>
  <Button shape="square" size="sm" aria-label="Italic">
    <TextItalicIcon aria-hidden />
  </Button>
  <Button shape="square" size="sm" aria-label="Underline">
    <TextUnderlineIcon aria-hidden />
  </Button>
</ButtonGroup>`,
      render: () => <FormattingToolbarDemo />,
    },
    {
      id: "split-action",
      title: "Split Action",
      description:
        "Pair a primary action button with a matching dropdown trigger button.",
      code: `<ButtonGroup aria-label="Export options">
  <Button variant="primary" icon={<DownloadSimpleIcon aria-hidden />}>
    Export CSV
  </Button>
  <Button variant="primary" shape="square" aria-label="More export formats">
    <CaretDownIcon aria-hidden />
  </Button>
</ButtonGroup>`,
      render: () => (
        <ButtonGroup aria-label="Export options">
          <Button variant="primary" icon={<DownloadSimpleIcon aria-hidden />}>
            Export CSV
          </Button>
          <Button
            variant="primary"
            shape="square"
            aria-label="More export formats"
          >
            <CaretDownIcon aria-hidden />
          </Button>
        </ButtonGroup>
      ),
    },
    {
      id: "vertical",
      title: "Vertical Orientation",
      description:
        "Stack joined buttons vertically with orientation=\"vertical\".",
      code: `<ButtonGroup orientation="vertical" aria-label="Zoom and copy controls">
  <Button size="sm" icon={<CopyIcon aria-hidden />}>
    Duplicate
  </Button>
  <Button size="sm" icon={<DownloadSimpleIcon aria-hidden />}>
    Download
  </Button>
</ButtonGroup>`,
      render: () => (
        <ButtonGroup orientation="vertical" aria-label="Item actions">
          <Button size="sm" icon={<CopyIcon aria-hidden />}>
            Duplicate
          </Button>
          <Button size="sm" icon={<DownloadSimpleIcon aria-hidden />}>
            Download
          </Button>
        </ButtonGroup>
      ),
    },
  ],
  exports: ["ButtonGroup", "buttonGroupVariants"],
  api: [
    {
      name: "ButtonGroup",
      description: "Flex container with role=\"group\" that joins child Button borders seamlessly.",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"horizontal"',
          description: "Direction along which buttons are stacked and joined.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional CSS classes applied to the group wrapper.",
        },
        {
          name: "aria-label",
          type: "string",
          description: "Accessible name describing the grouped set of actions.",
        },
      ],
    },
  ],
  notes: [
    "ButtonGroup renders role=\"group\" on its root div; pass aria-label or aria-labelledby so screen readers announce the purpose of the group.",
    "Hovered buttons lift to z-10 and keyboard-focused buttons lift to z-20 so shared borders and focus rings are never clipped by neighboring buttons.",
    "Use matching Button sizes inside a single ButtonGroup so borders and heights align cleanly.",
  ],
};

export default doc;
