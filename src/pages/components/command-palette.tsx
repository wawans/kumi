import * as React from "react";
import {
  GearSixIcon,
  GlobeIcon,
  KeyIcon,
  LightningIcon,
  MagnifyingGlassIcon,
  RocketLaunchIcon,
  TerminalIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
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
  CommandPaletteSeparator,
  CommandPaletteShortcut,
  CommandPaletteTrigger,
} from "@/components/ui/command-palette";
import { Kbd } from "@/components/ui/kbd";

interface CommandEntry {
  id: string;
  label: string;
  shortcut?: string;
  icon: "terminal" | "globe" | "rocket" | "key" | "gear" | "lightning";
}

const COMMAND_GROUPS: { value: string; items: CommandEntry[] }[] = [
  {
    value: "Navigation",
    items: [
      { id: "overview", label: "Go to Dashboard", shortcut: "G D", icon: "lightning" },
      { id: "domains", label: "Manage Domains", shortcut: "G M", icon: "globe" },
      { id: "settings", label: "Workspace Settings", shortcut: "G S", icon: "gear" },
    ],
  },
  {
    value: "Actions",
    items: [
      { id: "deploy", label: "Deploy Latest Release", shortcut: "⌘D", icon: "rocket" },
      { id: "logs", label: "Stream Live Logs", shortcut: "⌘L", icon: "terminal" },
      { id: "token", label: "Create API Token", icon: "key" },
    ],
  },
];

function renderEntryIcon(kind: CommandEntry["icon"]) {
  switch (kind) {
    case "globe":
      return <GlobeIcon aria-hidden />;
    case "rocket":
      return <RocketLaunchIcon aria-hidden />;
    case "key":
      return <KeyIcon aria-hidden />;
    case "gear":
      return <GearSixIcon aria-hidden />;
    case "lightning":
      return <LightningIcon aria-hidden />;
    default:
      return <TerminalIcon aria-hidden />;
  }
}

function CommandPaletteHeroDemo() {
  const [open, setOpen] = React.useState(false);
  const [lastCommand, setLastCommand] = React.useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <CommandPalette open={open} onOpenChange={setOpen} shortcut={false}>
        <CommandPaletteTrigger />
        <CommandPaletteContent
          items={COMMAND_GROUPS}
          itemToStringValue={(item) =>
            typeof item === "object" && item !== null && "label" in item
              ? String((item as CommandEntry).label)
              : String(item)
          }
        >
          <CommandPaletteInput placeholder="Search pages or actions…" />
          <CommandPaletteEmpty>No matching commands.</CommandPaletteEmpty>
          <CommandPaletteList>
            {(group: (typeof COMMAND_GROUPS)[number], idx: number) => (
              <CommandPaletteGroup key={group.value} items={group.items}>
                {idx > 0 && <CommandPaletteSeparator />}
                <CommandPaletteGroupLabel>
                  {group.value}
                </CommandPaletteGroupLabel>
                <CommandPaletteCollection>
                  {(item: CommandEntry) => (
                    <CommandPaletteItem
                      key={item.id}
                      value={item}
                      onSelect={() => setLastCommand(item.label)}
                    >
                      {renderEntryIcon(item.icon)}
                      <span className="truncate">{item.label}</span>
                      {item.shortcut && (
                        <CommandPaletteShortcut>
                          {item.shortcut}
                        </CommandPaletteShortcut>
                      )}
                    </CommandPaletteItem>
                  )}
                </CommandPaletteCollection>
              </CommandPaletteGroup>
            )}
          </CommandPaletteList>
          <CommandPaletteFooter>
            <span className="flex items-center gap-1.5">
              <Kbd>↑</Kbd>
              <Kbd>↓</Kbd>
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>↵</Kbd>
              <span>Run command</span>
            </span>
          </CommandPaletteFooter>
        </CommandPaletteContent>
      </CommandPalette>
      <span className="text-xs text-muted-foreground">
        {lastCommand
          ? `Last run: ${lastCommand}`
          : "Click trigger to open demo palette."}
      </span>
    </div>
  );
}

const QUICK_ACTIONS = [
  "Invite team member",
  "Switch workspace",
  "Copy project ID",
  "Toggle compact density",
  "Open documentation",
];

function CustomTriggerDemo() {
  const [selected, setSelected] = React.useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <CommandPalette shortcut={false}>
        <CommandPaletteTrigger
          render={
            <Button variant="primary" size="sm" icon={<MagnifyingGlassIcon aria-hidden />}>
              Quick actions
            </Button>
          }
        />
        <CommandPaletteContent items={QUICK_ACTIONS} label="Quick Actions">
          <CommandPaletteInput placeholder="Filter quick actions…" />
          <CommandPaletteEmpty>No matching actions.</CommandPaletteEmpty>
          <CommandPaletteList>
            {(action: string) => (
              <CommandPaletteItem
                key={action}
                value={action}
                onSelect={() => setSelected(action)}
              >
                <LightningIcon aria-hidden />
                <span>{action}</span>
              </CommandPaletteItem>
            )}
          </CommandPaletteList>
        </CommandPaletteContent>
      </CommandPalette>
      {selected && (
        <span className="text-xs text-muted-foreground">
          Triggered: <strong className="font-medium text-foreground">{selected}</strong>
        </span>
      )}
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "command-palette",
  usage: `import {
  CommandPalette,
  CommandPaletteContent,
  CommandPaletteEmpty,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
  CommandPaletteTrigger,
} from "@/components/ui/command-palette";

const actions = ["New project", "Invite member", "Billing settings"];

export function Example() {
  return (
    <CommandPalette>
      <CommandPaletteTrigger />
      <CommandPaletteContent items={actions}>
        <CommandPaletteInput placeholder="Search commands…" />
        <CommandPaletteEmpty />
        <CommandPaletteList>
          {(item: string) => (
            <CommandPaletteItem key={item} value={item} onSelect={() => {}}>
              {item}
            </CommandPaletteItem>
          )}
        </CommandPaletteList>
      </CommandPaletteContent>
    </CommandPalette>
  );
}`,
  hero: {
    description:
      "Modal spotlight search and command launcher combining Base UI Dialog with inline Autocomplete filtering and ⌘K / Ctrl+K shortcut support.",
    code: `function CommandPaletteHeroDemo() {
  const [open, setOpen] = React.useState(false);
  const [lastCommand, setLastCommand] = React.useState<string | null>(null);

  return (
    <CommandPalette open={open} onOpenChange={setOpen} shortcut={false}>
      <CommandPaletteTrigger />
      <CommandPaletteContent
        items={COMMAND_GROUPS}
        itemToStringValue={(item) => (item as CommandEntry).label}
      >
        <CommandPaletteInput placeholder="Search pages or actions…" />
        <CommandPaletteEmpty>No matching commands.</CommandPaletteEmpty>
        <CommandPaletteList>
          {(group, idx) => (
            <CommandPaletteGroup key={group.value} items={group.items}>
              {idx > 0 && <CommandPaletteSeparator />}
              <CommandPaletteGroupLabel>{group.value}</CommandPaletteGroupLabel>
              <CommandPaletteCollection>
                {(item: CommandEntry) => (
                  <CommandPaletteItem
                    key={item.id}
                    value={item}
                    onSelect={() => setLastCommand(item.label)}
                  >
                    <TerminalIcon aria-hidden />
                    <span className="truncate">{item.label}</span>
                    {item.shortcut && (
                      <CommandPaletteShortcut>{item.shortcut}</CommandPaletteShortcut>
                    )}
                  </CommandPaletteItem>
                )}
              </CommandPaletteCollection>
            </CommandPaletteGroup>
          )}
        </CommandPaletteList>
        <CommandPaletteFooter>
          <span>Use ↑ ↓ to navigate · ↵ to run</span>
        </CommandPaletteFooter>
      </CommandPaletteContent>
    </CommandPalette>
  );
}`,
    render: () => <CommandPaletteHeroDemo />,
  },
  examples: [
    {
      id: "custom-trigger",
      title: "Custom Trigger via Render Prop",
      description:
        "Pass any button to CommandPaletteTrigger using Base UI's render prop instead of the default search bar trigger.",
      code: `<CommandPalette shortcut={false}>
  <CommandPaletteTrigger
    render={
      <Button variant="primary" size="sm" icon={<MagnifyingGlassIcon aria-hidden />}>
        Quick actions
      </Button>
    }
  />
  <CommandPaletteContent items={QUICK_ACTIONS} label="Quick Actions">
    <CommandPaletteInput placeholder="Filter quick actions…" />
    <CommandPaletteEmpty>No matching actions.</CommandPaletteEmpty>
    <CommandPaletteList>
      {(action: string) => (
        <CommandPaletteItem key={action} value={action} onSelect={() => {}}>
          <LightningIcon aria-hidden />
          <span>{action}</span>
        </CommandPaletteItem>
      )}
    </CommandPaletteList>
  </CommandPaletteContent>
</CommandPalette>`,
      render: () => <CustomTriggerDemo />,
    },
  ],
  exports: [
    "CommandPalette",
    "CommandPaletteTrigger",
    "CommandPaletteContent",
    "CommandPaletteInput",
    "CommandPaletteList",
    "CommandPaletteEmpty",
    "CommandPaletteGroup",
    "CommandPaletteGroupLabel",
    "CommandPaletteItem",
    "CommandPaletteShortcut",
    "CommandPaletteSeparator",
    "CommandPaletteFooter",
    "CommandPaletteCollection",
    "useCommandPaletteFilter",
  ],
  api: [
    {
      name: "CommandPalette",
      description: "Dialog root that manages open state and optional ⌘K / Ctrl+K shortcut listener.",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state of the modal.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean) => void",
          description: "Callback fired when the palette opens or closes.",
        },
        {
          name: "shortcut",
          type: "boolean",
          default: "true",
          description: "Binds global ⌘K / Ctrl+K to toggle the palette. Set false for secondary or embedded palettes.",
        },
      ],
    },
    {
      name: "CommandPaletteContent",
      description: "Modal popup wrapping an inline Base UI Autocomplete root.",
      props: [
        {
          name: "items",
          type: "readonly Item[] | readonly Group[]",
          description: "Flat or grouped items filtered by the search input.",
        },
        {
          name: "itemToStringValue",
          type: "(item: Item) => string",
          description: "Extracts searchable text when items are objects instead of strings.",
        },
        {
          name: "autoHighlight",
          type: 'boolean | "always"',
          default: '"always"',
          description: "Automatically highlights the top matching command for instant Enter execution.",
        },
        {
          name: "label",
          type: "string",
          default: '"Command Palette"',
          description: "Screen-reader dialog title rendered inside BaseDialog.Title.",
        },
        {
          name: "filter",
          type: "Autocomplete.Root.Props['filter']",
          description: "Custom filter predicate overriding the default substring matcher.",
        },
      ],
    },
    {
      name: "CommandPaletteInput & CommandPaletteItem",
      description: "Search field and executable command rows.",
      props: [
        {
          name: "placeholder",
          type: "string",
          default: '"Type a command or search…"',
          description: "Placeholder text for CommandPaletteInput.",
        },
        {
          name: "showClear",
          type: "boolean",
          default: "true",
          description: "Shows an inline clear button in CommandPaletteInput when text is entered.",
        },
        {
          name: "onSelect",
          type: "() => void",
          description: "Callback executed when a CommandPaletteItem is clicked or activated with Enter.",
        },
        {
          name: "closeOnSelect",
          type: "boolean",
          default: "true",
          description: "Automatically closes the palette after CommandPaletteItem is selected.",
        },
      ],
    },
  ],
  notes: [
    "By default shortcut={true} binds ⌘K / Ctrl+K globally. Only keep shortcut enabled on one primary palette per page and pass shortcut={false} on secondary instances.",
    "The search input receives focus automatically when opened; use Arrow Up/Down to move, Enter to run the highlighted command, and Escape to dismiss.",
    "When passing object items to CommandPaletteContent, always provide itemToStringValue so Base UI filters against the right display field.",
    "Use Base UI's render prop on CommandPaletteTrigger to attach any custom button without nesting interactive elements.",
  ],
};

export default doc;
