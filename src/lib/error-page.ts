// Rendered by server.ts when SSR itself has crashed catastrophically — before
// React has mounted, so it cannot use src/lib/content.ts. Copy and styling
// are kept in sync with Yakini's brand voice and palette (see src/styles.css)
// by hand, since this is the one surface that must work with zero dependencies.
const COPY = {
  fr: {
    title: "Cette page n'a pas pu s'afficher.",
    body: "Un incident technique est survenu de notre côté. Vous pouvez réessayer, ou revenir à l'accueil.",
    retry: "Réessayer",
    home: "Retour à l'accueil",
    homeHref: "/fr",
  },
  en: {
    title: "This page couldn't load.",
    body: "Something went wrong on our end. You can try again, or head back home.",
    retry: "Try again",
    home: "Go home",
    homeHref: "/en",
  },
} as const;

// The request hasn't reached the router yet, so locale is read directly off
// the URL path rather than the app's usual $lang param.
export function renderErrorPage(requestUrl?: string): string {
  const lang = requestUrl?.includes("/en") ? "en" : "fr";
  const t = COPY[lang];

  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="utf-8" />
    <title>${t.title}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400&family=Archivo:wght@400;500;600&display=swap" />
    <style>
      :root { --navy: #0c2b15; --cream: #ffffff; --ink-soft: #5b6165; --bronze: #3d7a2e; --line: rgba(33,36,39,0.12); }
      body { font-family: "Archivo", ui-sans-serif, system-ui, sans-serif; background: var(--cream); color: var(--navy); display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 26rem; width: 100%; text-align: center; padding: 2rem; }
      .eyebrow { display: block; font-weight: 700; font-size: 12.5px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--bronze); margin-bottom: 0.75rem; }
      h1 { font-family: "Libre Baskerville", Georgia, "Times New Roman", serif; font-weight: 400; letter-spacing: -0.01em; font-size: 1.4rem; margin: 0 0 0.6rem; }
      p { color: var(--ink-soft); line-height: 1.55; margin: 0 0 1.75rem; }
      .actions { display: flex; gap: 0.6rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.7rem 1.3rem; border-radius: 999px; font: inherit; font-weight: 600; font-size: 0.9rem; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: var(--navy); color: #fff; }
      .secondary { background: transparent; color: var(--navy); border-color: var(--line); }
    </style>
  </head>
  <body>
    <div class="card">
      <span class="eyebrow">Yakini</span>
      <h1>${t.title}</h1>
      <p>${t.body}</p>
      <div class="actions">
        <button class="secondary" onclick="location.reload()">${t.retry}</button>
        <a class="primary" href="${t.homeHref}">${t.home}</a>
      </div>
    </div>
  </body>
</html>`;
}
