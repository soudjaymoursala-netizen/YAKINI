import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useRouterState,
  useParams,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { content, DEFAULT_LOCALE, type Locale } from "@/lib/content";

// Both fallback components can render for a path that matched no route at
// all (e.g. /en/some-typo'd-page) — in that case nothing in the route tree
// matched, so useParams has no $lang to read. The raw pathname from router
// state is available regardless of match status, so read the locale there.
function useFallbackLocale(): Locale {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return pathname === "/en" || pathname.startsWith("/en/")
    ? "en"
    : DEFAULT_LOCALE;
}

function NotFoundComponent() {
  const lang = useFallbackLocale();
  const c = content[lang].notFound;

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="wrap max-w-md text-center">
        <span className="eyebrow justify-center">Yakini</span>
        <h1 className="mt-4 font-display text-[clamp(28px,4vw,36px)] font-bold tracking-[-0.01em] text-navy">
          {c.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          {c.body}
        </p>
        <div className="mt-7">
          <Link to="/$lang" params={{ lang }} className="btn btn-navy">
            {c.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const lang = useFallbackLocale();
  const c = content[lang].error;

  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-4">
      <div className="wrap max-w-md text-center">
        <span className="eyebrow justify-center">{c.eyebrow}</span>
        <h1 className="mt-4 font-display text-[clamp(22px,3vw,28px)] font-bold tracking-[-0.01em] text-navy">
          {c.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          {c.body}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn border border-line text-ink transition-colors hover:border-navy hover:text-navy"
          >
            {c.ctaRetry}
          </button>
          <a href={`/${lang}`} className="btn btn-navy">
            {c.ctaHome}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Yakini" },
      { name: "theme-color", content: "#0B2545" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,440;0,9..144,560;0,9..144,680;1,9..144,440&family=Archivo:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const params = useParams({ strict: false }) as { lang?: string };
  const lang = params.lang ?? DEFAULT_LOCALE;

  return (
    <html lang={lang}>
      <head>
        <HeadContent />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    // Required: nested routes render here. Removing <Outlet /> breaks all child routes.
    <Outlet />
  );
}
