import { ArrowLeftIcon } from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { Empty } from "@/components/ui/empty";
import { usePageTitle, useRouter } from "@/router";

export function NotFoundPage() {
  usePageTitle("Page Not Found — Kumi UI");
  const { pathname, navigate } = useRouter();

  return (
    <Empty
      className="py-20"
      title="Page not found"
      description={
        <>
          No documentation page exists at{" "}
          <code className="font-mono text-foreground">{pathname}</code>.
        </>
      }
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button variant="primary" onClick={() => navigate("/")}>
          <ArrowLeftIcon aria-hidden />
          Back to Overview
        </Button>
        <Button variant="secondary" onClick={() => navigate("/components")}>
          Browse Components
        </Button>
      </div>
    </Empty>
  );
}
