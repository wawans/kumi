import * as React from "react";
import {
  CopyIcon,
  DotsThreeIcon,
  DownloadSimpleIcon,
  FolderSimpleIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  TrashIcon,
  TrayIcon,
} from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Kbd } from "@/components/ui/kbd";

function HeroMenuDemo() {
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button icon={<DotsThreeIcon aria-hidden />}>Project actions</Button>
          }
        />
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>billing-api</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => setLastAction("Rename")}>
            <PencilSimpleIcon aria-hidden />
            Rename
            <Kbd className="ml-auto">⌘R</Kbd>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setLastAction("Duplicate")}>
            <CopyIcon aria-hidden />
            Duplicate
            <Kbd className="ml-auto">⌘D</Kbd>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setLastAction("Archive")}>
            <TrayIcon aria-hidden />
            Archive
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <DownloadSimpleIcon aria-hidden />
              Export config
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuItem onClick={() => setLastAction("Export JSON")}>
                JSON format
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLastAction("Export YAML")}>
                YAML format
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            variant="danger"
            onClick={() => setLastAction("Delete")}
          >
            <TrashIcon aria-hidden />
            Delete project
            <Kbd className="ml-auto">⌫</Kbd>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {lastAction && (
        <span className="text-xs text-muted-foreground">
          Selected: <strong className="font-medium text-foreground">{lastAction}</strong>
        </span>
      )}
    </div>
  );
}

function CheckboxAndRadioMenuDemo() {
  const [autoDeploy, setAutoDeploy] = React.useState(true);
  const [emailAlerts, setEmailAlerts] = React.useState(false);
  const [environment, setEnvironment] = React.useState("production");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="outline">Deployment options</Button>}
        />
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel>Automation</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            checked={autoDeploy}
            onCheckedChange={setAutoDeploy}
          >
            Auto-deploy on merge
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={emailAlerts}
            onCheckedChange={setEmailAlerts}
          >
            Email release summary
          </DropdownMenuCheckboxItem>
          <DropdownMenuSeparator />
          <DropdownMenuLabel>Target environment</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={environment}
            onValueChange={setEnvironment}
          >
            <DropdownMenuRadioItem value="production">
              Production
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="staging">
              Staging
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="preview">
              Preview
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="flex flex-wrap items-center gap-1.5">
        <Badge variant="outline" className="capitalize">
          {environment}
        </Badge>
        {autoDeploy && <Badge variant="success">Auto-deploy</Badge>}
        {emailAlerts && <Badge variant="info">Email alerts</Badge>}
      </div>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "dropdown-menu",
  usage: `import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button>Actions</Button>} />
      <DropdownMenuContent>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="danger">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
  hero: {
    description:
      "Action menu built on Base UI Menu with icons, keyboard shortcut hints, nested submenus, and destructive danger actions.",
    code: `<DropdownMenu>
  <DropdownMenuTrigger
    render={<Button icon={<DotsThreeIcon aria-hidden />}>Project actions</Button>}
  />
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>billing-api</DropdownMenuLabel>
    <DropdownMenuItem>
      <PencilSimpleIcon aria-hidden />
      Rename
      <Kbd className="ml-auto">⌘R</Kbd>
    </DropdownMenuItem>
    <DropdownMenuItem>
      <CopyIcon aria-hidden />
      Duplicate
      <Kbd className="ml-auto">⌘D</Kbd>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuSub>
      <DropdownMenuSubTrigger>
        <DownloadSimpleIcon aria-hidden />
        Export config
      </DropdownMenuSubTrigger>
      <DropdownMenuSubContent>
        <DropdownMenuItem>JSON format</DropdownMenuItem>
        <DropdownMenuItem>YAML format</DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="danger">
      <TrashIcon aria-hidden />
      Delete project
      <Kbd className="ml-auto">⌫</Kbd>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    render: () => <HeroMenuDemo />,
  },
  examples: [
    {
      id: "checkbox-and-radio",
      title: "Checkboxes & Radio Groups",
      description:
        "Combine DropdownMenuCheckboxItem for independent toggles and DropdownMenuRadioGroup for mutually exclusive choices.",
      code: `function CheckboxAndRadioMenuDemo() {
  const [autoDeploy, setAutoDeploy] = React.useState(true);
  const [emailAlerts, setEmailAlerts] = React.useState(false);
  const [environment, setEnvironment] = React.useState("production");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline">Deployment options</Button>} />
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Automation</DropdownMenuLabel>
        <DropdownMenuCheckboxItem checked={autoDeploy} onCheckedChange={setAutoDeploy}>
          Auto-deploy on merge
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={emailAlerts} onCheckedChange={setEmailAlerts}>
          Email release summary
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Target environment</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={environment} onValueChange={setEnvironment}>
          <DropdownMenuRadioItem value="production">Production</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="staging">Staging</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="preview">Preview</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,
      render: () => <CheckboxAndRadioMenuDemo />,
    },
    {
      id: "submenus-and-groups",
      title: "Nested Submenus & Disabled Items",
      description:
        "Organize deeper commands into DropdownMenuSub cascades and disable unavailable items without removing them from the menu.",
      code: `<DropdownMenu>
  <DropdownMenuTrigger
    render={
      <Button
        variant="ghost"
        size="sm"
        shape="square"
        aria-label="More file options"
      >
        <DotsThreeIcon aria-hidden />
      </Button>
    }
  />
  <DropdownMenuContent align="end" className="w-52">
    <DropdownMenuGroup>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>
          <FolderSimpleIcon aria-hidden />
          Move to folder
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Design systems</DropdownMenuItem>
          <DropdownMenuItem>Quarterly reports</DropdownMenuItem>
          <DropdownMenuItem>Archived</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>
          <ShareNetworkIcon aria-hidden />
          Share with team
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Copy invite link</DropdownMenuItem>
          <DropdownMenuItem disabled>Publish publicly (Admin only)</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem disabled>Restore previous version</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      render: () => (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="outline"
                size="sm"
                shape="square"
                aria-label="More file options"
              >
                <DotsThreeIcon aria-hidden />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuGroup>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <FolderSimpleIcon aria-hidden />
                  Move to folder
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Design systems</DropdownMenuItem>
                  <DropdownMenuItem>Quarterly reports</DropdownMenuItem>
                  <DropdownMenuItem>Archived</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <ShareNetworkIcon aria-hidden />
                  Share with team
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Copy invite link</DropdownMenuItem>
                  <DropdownMenuItem disabled>
                    Publish publicly (Admin only)
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>Restore previous version</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ],
  exports: [
    "DropdownMenu",
    "DropdownMenuTrigger",
    "DropdownMenuContent",
    "DropdownMenuItem",
    "DropdownMenuLabel",
    "DropdownMenuSeparator",
    "DropdownMenuGroup",
    "DropdownMenuCheckboxItem",
    "DropdownMenuRadioGroup",
    "DropdownMenuRadioItem",
    "DropdownMenuSub",
    "DropdownMenuSubTrigger",
    "DropdownMenuSubContent",
  ],
  api: [
    {
      name: "DropdownMenu",
      description: "Root state container wrapping @base-ui/react/menu Root.",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state.",
        },
        {
          name: "defaultOpen",
          type: "boolean",
          default: "false",
          description: "Initial open state when uncontrolled.",
        },
        {
          name: "onOpenChange",
          type: "(open: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Fired when the menu opens or closes.",
        },
      ],
    },
    {
      name: "DropdownMenuContent",
      description: "Portaled and positioned menu surface wrapping Base UI Positioner and Popup.",
      props: [
        {
          name: "side",
          type: '"top" | "bottom" | "left" | "right" | "inline-start" | "inline-end"',
          default: '"bottom"',
          description: "Preferred side relative to the trigger.",
        },
        {
          name: "align",
          type: '"start" | "center" | "end"',
          default: '"start"',
          description: "Cross-axis alignment relative to the trigger.",
        },
        {
          name: "sideOffset",
          type: "number",
          default: "4",
          description: "Pixel gap between the trigger and menu surface.",
        },
      ],
    },
    {
      name: "DropdownMenuItem",
      description: "Interactive command item wrapping Base UI Menu.Item.",
      props: [
        {
          name: "variant",
          type: '"default" | "danger"',
          default: '"default"',
          description: "Use danger to style destructive actions with destructive tint text and highlight.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Prevents selection and dims the item.",
        },
        {
          name: "closeOnClick",
          type: "boolean",
          default: "true",
          description: "Controls whether clicking this item closes the menu.",
        },
      ],
    },
    {
      name: "DropdownMenuCheckboxItem / DropdownMenuRadioGroup / DropdownMenuRadioItem",
      description: "Stateful toggle and single-choice menu items with built-in indicators.",
      props: [
        {
          name: "checked / defaultChecked",
          type: "boolean",
          description: "Controlled or uncontrolled checked state on DropdownMenuCheckboxItem.",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean, eventDetails: ChangeEventDetails) => void",
          description: "Called when a checkbox item is toggled.",
        },
        {
          name: "value / defaultValue",
          type: "string",
          description: "Selected value on DropdownMenuRadioGroup and option value on DropdownMenuRadioItem.",
        },
        {
          name: "onValueChange",
          type: "(value: any, eventDetails: ChangeEventDetails) => void",
          description: "Called when a radio item is chosen.",
        },
      ],
    },
    {
      name: "DropdownMenuSubContent",
      description: "Positioned submenu panel rendered to the right of DropdownMenuSubTrigger.",
      props: [
        {
          name: "sideOffset",
          type: "number",
          default: "2",
          description: "Horizontal gap between the submenu trigger and submenu panel.",
        },
        {
          name: "alignOffset",
          type: "number",
          default: "-4",
          description: "Vertical offset aligning the first submenu item with its trigger.",
        },
      ],
    },
  ],
  notes: [
    "DropdownMenuItem accepts `variant=\"danger\"` for destructive actions so icons and text share the destructive tint foreground token cleanly across light and dark modes.",
    "DropdownMenuLabel renders a standalone heading `div` so it works both inside and outside DropdownMenuGroup without requiring a group wrapper.",
    "Arrow Up/Down move through items, Arrow Right/Left open and close nested submenus, typing characters jumps by label, and Escape closes the menu.",
    "Use `DropdownMenuTrigger`'s `render` prop with a Kumi Button and provide an `aria-label` whenever the trigger is icon-only.",
  ],
};

export default doc;
