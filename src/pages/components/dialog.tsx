import * as React from "react";
import { PencilSimpleIcon, TrashIcon } from "@phosphor-icons/react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function EditProfileDialogDemo() {
  const [open, setOpen] = React.useState(false);
  const [displayName, setDisplayName] = React.useState("Hannah Lin");
  const [savedName, setSavedName] = React.useState("Hannah Lin");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavedName(displayName.trim() || savedName);
    setOpen(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button variant="primary" icon={<PencilSimpleIcon aria-hidden />}>
              Edit profile
            </Button>
          }
        />
        <DialogContent>
          <form onSubmit={handleSubmit} className="grid gap-4">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Update the display name shown across your workspace and team
                activity.
              </DialogDescription>
            </DialogHeader>
            <Field label="Display name" required>
              <Input
                name="displayName"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary">Cancel</Button>} />
              <Button type="submit" variant="primary">
                Save changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <span className="text-xs text-muted-foreground">
        Current name: <strong className="font-medium text-foreground">{savedName}</strong>
      </span>
    </div>
  );
}

function DeleteConfirmationDialogDemo() {
  const [open, setOpen] = React.useState(false);
  const [confirmText, setConfirmText] = React.useState("");
  const canDelete = confirmText === "billing-api";

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) setConfirmText("");
      }}
    >
      <DialogTrigger
        render={
          <Button
            variant="secondary-destructive"
            icon={<TrashIcon aria-hidden />}
          >
            Delete project
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete billing-api?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. All environments and deployment logs
            for this project will be removed permanently.
          </DialogDescription>
        </DialogHeader>
        <Field label="Type billing-api to confirm" required>
          <Input
            name="confirm"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="billing-api"
          />
        </Field>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            disabled={!canDelete}
            onClick={() => setOpen(false)}
          >
            Delete project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const doc: ComponentDoc = {
  slug: "dialog",
  usage: `import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button>Open dialog</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Project settings</DialogTitle>
          <DialogDescription>Review or update general details.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">Close</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
  hero: {
    description:
      "Modal dialog built on Base UI Dialog with portal rendering, backdrop transitions, and an automatic top-right close button.",
    code: `function EditProfileDialogDemo() {
  const [open, setOpen] = React.useState(false);
  const [displayName, setDisplayName] = React.useState("Hannah Lin");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="primary" icon={<PencilSimpleIcon aria-hidden />}>
            Edit profile
          </Button>
        }
      />
      <DialogContent>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
          className="grid gap-4"
        >
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Update the display name shown across your workspace and team activity.
            </DialogDescription>
          </DialogHeader>
          <Field label="Display name" required>
            <Input
              name="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary">Cancel</Button>} />
            <Button type="submit" variant="primary">
              Save changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}`,
    render: () => <EditProfileDialogDemo />,
  },
  examples: [
    {
      id: "confirmation",
      title: "Confirmation with Validation",
      description:
        "Keep destructive actions disabled until the user confirms the resource name.",
      code: `function DeleteConfirmationDialogDemo() {
  const [open, setOpen] = React.useState(false);
  const [confirmText, setConfirmText] = React.useState("");
  const canDelete = confirmText === "billing-api";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="secondary-destructive" icon={<TrashIcon aria-hidden />}>
            Delete project
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete billing-api?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. All environments and deployment logs will be removed permanently.
          </DialogDescription>
        </DialogHeader>
        <Field label="Type billing-api to confirm" required>
          <Input
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="billing-api"
          />
        </Field>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button variant="destructive" disabled={!canDelete} onClick={() => setOpen(false)}>
            Delete project
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,
      render: () => <DeleteConfirmationDialogDemo />,
    },
    {
      id: "without-close-button",
      title: "Custom Close Action",
      description:
        "Hide the default corner close button with showCloseButton={false} when you want users to dismiss through explicit footer actions.",
      code: `<Dialog>
  <DialogTrigger render={<Button variant="outline">View release note</Button>} />
  <DialogContent showCloseButton={false} className="sm:max-w-md">
    <DialogHeader className="pr-0">
      <DialogTitle>Scheduled maintenance</DialogTitle>
      <DialogDescription>
        Read-only mode will run Sunday from 02:00 to 02:20 UTC while we upgrade database storage.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="primary">Got it</Button>} />
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      render: () => (
        <Dialog>
          <DialogTrigger
            render={<Button variant="outline">View release note</Button>}
          />
          <DialogContent showCloseButton={false} className="sm:max-w-md">
            <DialogHeader className="pr-0">
              <DialogTitle>Scheduled maintenance</DialogTitle>
              <DialogDescription>
                Read-only mode will run Sunday from 02:00 to 02:20 UTC while we
                upgrade database storage.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="primary">Got it</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ),
    },
  ],
  exports: [
    "Dialog",
    "DialogClose",
    "DialogContent",
    "DialogDescription",
    "DialogFooter",
    "DialogHeader",
    "DialogOverlay",
    "DialogPortal",
    "DialogTitle",
    "DialogTrigger",
  ],
  api: [
    {
      name: "Dialog",
      description: "Root state provider wrapping @base-ui/react/dialog Root.",
      props: [
        {
          name: "open",
          type: "boolean",
          description: "Controlled open state of the dialog.",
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
          description: "Called when the dialog opens or closes.",
        },
        {
          name: "modal",
          type: 'boolean | "trap-focus"',
          default: "true",
          description: "Controls whether interaction outside the dialog is blocked.",
        },
        {
          name: "disablePointerDismissal",
          type: "boolean",
          default: "false",
          description: "Prevents closing the dialog when clicking the backdrop.",
        },
      ],
    },
    {
      name: "DialogTrigger / DialogClose",
      description: "Buttons that open or close the dialog. Pass a Kumi Button via the Base UI render prop.",
      props: [
        {
          name: "render",
          type: "React.ReactElement | ((props, state) => React.ReactElement)",
          description: "Replaces the underlying button element cleanly without nesting interactive tags.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables triggering or closing the dialog.",
        },
      ],
    },
    {
      name: "DialogContent",
      description: "Renders Base UI Dialog.Portal, DialogOverlay, and Dialog.Popup.",
      props: [
        {
          name: "showCloseButton",
          type: "boolean",
          default: "true",
          description: "Shows the top-right dismiss icon button inside the dialog.",
        },
        {
          name: "className",
          type: "string",
          description: "Additional classes merged onto the popup surface (for example, custom max-width).",
        },
      ],
    },
    {
      name: "DialogHeader / DialogFooter / DialogTitle / DialogDescription",
      description: "Structural typography and action layout parts for dialog content.",
      props: [
        {
          name: "className",
          type: "string",
          description: "Optional class overrides for layout spacing or alignment.",
        },
      ],
    },
  ],
  notes: [
    "Always compose DialogTrigger and DialogClose with Base UI's `render` prop (such as `render={<Button>Open</Button>}`) rather than nesting a button inside another button.",
    "Include DialogTitle inside DialogContent so screen readers announce the dialog properly via `aria-labelledby`, and add DialogDescription when extra context is helpful.",
    "Pressing Escape or clicking the backdrop closes the dialog automatically, and focus returns to the trigger when dismissed.",
    "For structured multi-layer dialogs with pinned headers, scrollable bodies, and automatic dismiss footers, prefer LayerDialog.",
  ],
};

export default doc;
