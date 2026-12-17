import * as React from "react";

import { ComponentPage } from "@/components/ComponentPage";
import { DocsLayout } from "@/components/DocsLayout";
import { getComponentBySlug, getItemPath } from "@/data/catalog";
import { BlocksIndexPage } from "@/pages/BlocksIndexPage";
import { ComponentsIndexPage } from "@/pages/ComponentsIndexPage";
import { InstallationPage } from "@/pages/InstallationPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { OverviewPage } from "@/pages/OverviewPage";
import { SkillsPage } from "@/pages/SkillsPage";
import { TokensPage } from "@/pages/TokensPage";
import { useRouter } from "@/router";

function LegacyBlockRedirect({ to }: { to: string }) {
  const { navigate } = useRouter();
  React.useEffect(() => {
    navigate(to, { replace: true });
  }, [navigate, to]);
  return null;
}

function ActivePage() {
  const { pathname } = useRouter();

  if (pathname === "/") return <OverviewPage />;
  if (pathname === "/docs/installation") return <InstallationPage />;
  if (pathname === "/docs/tokens") return <TokensPage />;
  if (pathname === "/docs/skills") return <SkillsPage />;
  if (pathname === "/components") return <ComponentsIndexPage />;
  if (pathname === "/blocks") return <BlocksIndexPage />;

  if (pathname.startsWith("/blocks/")) {
    const slug = pathname.slice("/blocks/".length);
    const item = getComponentBySlug(slug);
    if (item && item.type === "registry:block") {
      return <ComponentPage key={item.slug} item={item} />;
    }
  }

  if (pathname.startsWith("/components/")) {
    const slug = pathname.slice("/components/".length);
    const item = getComponentBySlug(slug);
    if (item) {
      if (item.type === "registry:block") {
        return <LegacyBlockRedirect to={getItemPath(item)} />;
      }
      return <ComponentPage key={item.slug} item={item} />;
    }
  }

  return <NotFoundPage />;
}

export default function App() {
  return (
    <DocsLayout>
      <ActivePage />
    </DocsLayout>
  );
}
