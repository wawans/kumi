import * as React from "react";

import type { ComponentDoc } from "@/components/types";
import { Button } from "@/components/ui/button";
import { useToastManager } from "@/components/ui/toast";

function ToastVariantsDemo() {
  const toastManager = useToastManager();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            title: "Deployment queued",
            description: "api-gateway is building version 2.4.1.",
          })
        }
      >
        Default
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            type: "info",
            title: "Certificate renewing",
            description: "Your TLS certificate refreshes automatically.",
          })
        }
      >
        Info
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            type: "success",
            title: "Release published",
            description: "Version 2.4.1 is now live in production.",
          })
        }
      >
        Success
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            type: "warning",
            title: "Approaching storage limit",
            description: "88% of your monthly workspace allowance is used.",
          })
        }
      >
        Warning
      </Button>
      <Button
        size="sm"
        variant="secondary-destructive"
        onClick={() =>
          toastManager.add({
            type: "destructive",
            title: "Deployment failed",
            description: "Build bundle exceeded the 10 MB size limit.",
          })
        }
      >
        Destructive
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toastManager.add({
            type: "error",
            title: "Connection lost",
            description: "Using type=\"error\" maps to the destructive style.",
          })
        }
      >
        Error alias
      </Button>
    </div>
  );
}

function ToastActionDemo() {
  const toastManager = useToastManager();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        size="sm"
        onClick={() => {
          const id = toastManager.add({
            title: "Project archived",
            description: "marketing-site was moved to the archive.",
            actionProps: {
              children: "Undo",
              onClick: () => {
                toastManager.close(id);
                toastManager.add({
                  type: "success",
                  title: "Project restored",
                  description: "marketing-site is active again.",
                });
              },
            },
          });
        }}
      >
        Archive with undo
      </Button>

      <Button
        size="sm"
        variant="secondary-destructive"
        onClick={() =>
          toastManager.add({
            type: "destructive",
            title: "Webhook delivery failed",
            description: "Endpoint returned HTTP 503 three times.",
            actionProps: {
              children: "Retry now",
              onClick: () =>
                toastManager.add({
                  type: "info",
                  title: "Retry queued",
                  description: "Delivering webhook event again.",
                }),
            },
          })
        }
      >
        Destructive with action
      </Button>
    </div>
  );
}

function ToastPromiseAndUpdateDemo() {
  const toastManager = useToastManager();

  const runPromiseSuccess = () => {
    const task = new Promise<string>((resolve) => {
      window.setTimeout(() => resolve("v2.4.2"), 1200);
    });
    toastManager.promise(task, {
      loading: {
        type: "info",
        title: "Publishing release…",
        description: "Uploading build files and verifying health checks.",
      },
      success: (version) => ({
        type: "success",
        title: `Published ${version}`,
        description: "All regions updated cleanly.",
      }),
      error: {
        type: "destructive",
        title: "Publish failed",
        description: "Please inspect the build log and retry.",
      },
    });
  };

  const runPromiseFailure = () => {
    const task = new Promise<never>((_, reject) => {
      window.setTimeout(() => reject(new Error("Upstream timed out")), 1200);
    });
    toastManager
      .promise(task, {
        loading: {
          type: "info",
          title: "Running database backup…",
          description: "Snapshotting primary tables.",
        },
        success: {
          type: "success",
          title: "Backup complete",
        },
        error: (err: Error) => ({
          type: "destructive",
          title: "Backup failed",
          description: err.message,
        }),
      })
      .catch(() => {});
  };

  const runManualUpdate = () => {
    const id = toastManager.add({
      type: "info",
      title: "Exporting CSV (step 1 of 2)…",
      description: "Querying 14,200 invoice rows.",
      timeout: 0,
    });
    window.setTimeout(() => {
      toastManager.update(id, {
        type: "success",
        title: "Export ready",
        description: "invoices-2026.csv downloaded to your computer.",
        timeout: 4000,
      });
    }, 1200);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button size="sm" variant="primary" onClick={runPromiseSuccess}>
        Promise (success)
      </Button>
      <Button size="sm" variant="outline" onClick={runPromiseFailure}>
        Promise (error)
      </Button>
      <Button size="sm" onClick={runManualUpdate}>
        Update in place
      </Button>
    </div>
  );
}

const doc: ComponentDoc = {
  slug: "toast",
  usage: `import { ToastProvider, useToastManager } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

// 1. Mount <ToastProvider> once near the root of your application.
export function App({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}

// 2. Trigger notifications from any nested component.
export function SaveButton() {
  const toastManager = useToastManager();
  return (
    <Button
      onClick={() =>
        toastManager.add({
          type: "success",
          title: "Changes saved",
          description: "Your settings have been updated.",
        })
      }
    >
      Save
    </Button>
  );
}`,
  hero: {
    description:
      "Transient notifications built on Base UI Toast with semantic variants, automatic icons, action buttons, and promise/update helpers.",
    code: `function ToastVariantsDemo() {
  const toastManager = useToastManager();

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            title: "Deployment queued",
            description: "api-gateway is building version 2.4.1.",
          })
        }
      >
        Default
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            type: "info",
            title: "Certificate renewing",
            description: "Your TLS certificate refreshes automatically.",
          })
        }
      >
        Info
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            type: "success",
            title: "Release published",
            description: "Version 2.4.1 is now live in production.",
          })
        }
      >
        Success
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toastManager.add({
            type: "warning",
            title: "Approaching storage limit",
            description: "88% of your monthly workspace allowance is used.",
          })
        }
      >
        Warning
      </Button>
      <Button
        size="sm"
        variant="secondary-destructive"
        onClick={() =>
          toastManager.add({
            type: "destructive",
            title: "Deployment failed",
            description: "Build bundle exceeded the 10 MB size limit.",
          })
        }
      >
        Destructive
      </Button>
    </div>
  );
}`,
    render: () => <ToastVariantsDemo />,
  },
  examples: [
    {
      id: "with-actions",
      title: "Action Buttons",
      description:
        "Attach an inline follow-up button (such as Undo or Retry) via actionProps, and close or replace the toast by its returned id.",
      code: `function ToastActionDemo() {
  const toastManager = useToastManager();

  return (
    <Button
      size="sm"
      onClick={() => {
        const id = toastManager.add({
          title: "Project archived",
          description: "marketing-site was moved to the archive.",
          actionProps: {
            children: "Undo",
            onClick: () => {
              toastManager.close(id);
              toastManager.add({
                type: "success",
                title: "Project restored",
                description: "marketing-site is active again.",
              });
            },
          },
        });
      }}
    >
      Archive with undo
    </Button>
  );
}`,
      render: () => <ToastActionDemo />,
    },
    {
      id: "promise-and-update",
      title: "Promise & In-Place Updates",
      description:
        "Track async operations with toastManager.promise(), or update an existing notification step-by-step using toastManager.update(id, nextOptions).",
      code: `function ToastPromiseAndUpdateDemo() {
  const toastManager = useToastManager();

  const runPublish = () => {
    const task = new Promise<string>((resolve) => {
      window.setTimeout(() => resolve("v2.4.2"), 1200);
    });

    toastManager.promise(task, {
      loading: {
        type: "info",
        title: "Publishing release…",
        description: "Uploading build files and verifying health checks.",
      },
      success: (version) => ({
        type: "success",
        title: \`Published \${version}\`,
        description: "All regions updated cleanly.",
      }),
      error: {
        type: "destructive",
        title: "Publish failed",
        description: "Please inspect the build log and retry.",
      },
    });
  };

  return <Button size="sm" variant="primary" onClick={runPublish}>Publish</Button>;
}`,
      render: () => <ToastPromiseAndUpdateDemo />,
    },
  ],
  exports: [
    "ToastProvider",
    "ToastViewport",
    "useToastManager",
    "createToastManager",
    "toastVariants",
  ],
  api: [
    {
      name: "ToastProvider",
      description:
        "Wraps @base-ui/react/toast Provider and mounts the bottom-right ToastViewport automatically.",
      props: [
        {
          name: "timeout",
          type: "number",
          default: "5000",
          description: "Default auto-dismiss duration in milliseconds for queued toasts.",
        },
        {
          name: "limit",
          type: "number",
          default: "3",
          description: "Maximum number of visible toasts displayed simultaneously.",
        },
        {
          name: "toastManager",
          type: "ToastManager",
          description: "Optional external manager created via createToastManager() for triggering toasts outside React components.",
        },
        {
          name: "viewportClassName",
          type: "string",
          description: "Optional classes merged onto ToastViewport (for example, changing screen corner placement).",
        },
      ],
    },
    {
      name: "useToastManager()",
      description: "Hook returning the active toast list and imperative methods to create, update, or close toasts.",
      props: [
        {
          name: "add(options)",
          type: "(options: ToastManagerAddOptions) => string",
          description: "Queues a toast and returns its unique id. Supports title, description, type (\"default\" | \"info\" | \"success\" | \"warning\" | \"destructive\" | \"error\"), timeout, priority, and actionProps.",
        },
        {
          name: "update(id, updates)",
          type: "(id: string, updates: ToastManagerUpdateOptions) => void",
          description: "Updates an existing toast in place (for example, transitioning from info to success).",
        },
        {
          name: "promise(promise, options)",
          type: "(promise: Promise<T>, options: { loading, success, error }) => Promise<T>",
          description: "Displays a loading toast and automatically transitions it when the promise settles.",
        },
        {
          name: "close(id?)",
          type: "(id?: string) => void",
          description: "Dismisses a specific toast by id, or closes all active toasts if omitted.",
        },
      ],
    },
  ],
  notes: [
    "Mount `<ToastProvider>` once near your application root — it renders `<ToastViewport>` automatically so you do not need to mount a separate toaster container.",
    "Passing `type: \"error\"` is mapped automatically to the `destructive` variant, giving you matching icon, tint surface, and ring tokens.",
    "Pass `createToastManager()` to `<ToastProvider toastManager={manager}>` when you need to trigger notifications from non-React modules like API interceptors.",
    "Hovering or focusing the toast viewport pauses auto-dismiss timers, and every toast includes a keyboard-accessible close button labeled `Dismiss notification`.",
  ],
};

export default doc;
