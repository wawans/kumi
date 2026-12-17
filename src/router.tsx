import * as React from "react";

const RAW_BASE = import.meta.env.BASE_URL || "/";
export const BASE_PATH = RAW_BASE.endsWith("/")
  ? RAW_BASE.slice(0, -1)
  : RAW_BASE;

/** Normalize a browser pathname into an app-relative route starting with `/`. */
export function stripBasePath(pathname: string): string {
  let path = pathname;
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    path = path.slice(BASE_PATH.length) || "/";
  }
  if (!path.startsWith("/")) path = `/${path}`;
  if (path.length > 1 && path.endsWith("/")) {
    path = path.slice(0, -1);
  }
  return path;
}

/** Build a browser href including `BASE_PATH` from an app-relative path. */
export function withBasePath(appPath: string): string {
  if (/^https?:\/\//.test(appPath) || appPath.startsWith("#")) {
    return appPath;
  }
  const normalized = appPath.startsWith("/") ? appPath : `/${appPath}`;
  return `${BASE_PATH}${normalized}`;
}

export interface RouterContextValue {
  /** App-relative normalized pathname (e.g. "/", "/components/button"). */
  pathname: string;
  /** Current URL hash without `#` (e.g. "api-reference"). */
  hash: string;
  /** Navigate to an app-relative path (optionally including `#hash`). */
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = React.createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = React.useState(() => ({
    pathname:
      typeof window !== "undefined"
        ? stripBasePath(window.location.pathname)
        : "/",
    hash:
      typeof window !== "undefined"
        ? window.location.hash.replace(/^#/, "")
        : "",
  }));

  React.useEffect(() => {
    const sync = () => {
      setLocation({
        pathname: stripBasePath(window.location.pathname),
        hash: window.location.hash.replace(/^#/, ""),
      });
    };
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const navigate = React.useCallback(
    (to: string, options?: { replace?: boolean }) => {
      const [rawPath, rawHash = ""] = to.split("#");
      const targetPath = stripBasePath(rawPath || location.pathname);
      const nextUrl = `${withBasePath(targetPath)}${rawHash ? `#${rawHash}` : ""}`;

      if (options?.replace) {
        window.history.replaceState(null, "", nextUrl);
      } else {
        window.history.pushState(null, "", nextUrl);
      }

      setLocation({ pathname: targetPath, hash: rawHash });

      if (rawHash) {
        requestAnimationFrame(() => {
          document.getElementById(rawHash)?.scrollIntoView({ behavior: "smooth" });
        });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    },
    [location.pathname],
  );

  const value = React.useMemo<RouterContextValue>(
    () => ({
      pathname: location.pathname,
      hash: location.hash,
      navigate,
    }),
    [location.pathname, location.hash, navigate],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = React.useContext(RouterContext);
  if (!ctx) {
    throw new Error("useRouter must be used inside <RouterProvider>.");
  }
  return ctx;
}

export interface RouteLinkProps
  extends Omit<React.ComponentProps<"a">, "href"> {
  to: string;
}

export const RouteLink = React.forwardRef<HTMLAnchorElement, RouteLinkProps>(
  ({ to, onClick, target, ...props }, ref) => {
    const { navigate } = useRouter();
    const href = withBasePath(to);

    return (
      <a
        ref={ref}
        href={href}
        target={target}
        onClick={(event) => {
          onClick?.(event);
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            (target && target !== "_self") ||
            /^https?:\/\//.test(to)
          ) {
            return;
          }
          event.preventDefault();
          navigate(to);
        }}
        {...props}
      />
    );
  },
);
RouteLink.displayName = "RouteLink";

/** Keep document.title synchronized with the active page. */
export function usePageTitle(title: string) {
  React.useEffect(() => {
    document.title = title;
  }, [title]);
}
