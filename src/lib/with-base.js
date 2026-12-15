// The raw-imported page markup (Learn/Beginner/Advanced/Pro) has internal
// links like href="/learn" written for an app served at the domain root.
// React Router's <Link>/<BrowserRouter basename> handle this automatically,
// but these are plain <a> tags inside dangerouslySetInnerHTML, so they need
// the same prefix applied by hand when the app is served from a sub-path
// (e.g. "/cube/" on GitHub Pages). import.meta.env.BASE_URL already ends
// with a trailing slash, so this turns href="/learn" into href="/cube/learn"
// and href="/" into href="/cube/" — and is a no-op ("/") in every other
// deployment (Netlify, Vercel, a custom domain, local dev).
export function withBase(html) {
  const base = import.meta.env.BASE_URL;
  if (base === '/') return html;
  return html.replaceAll('href="/', `href="${base}`);
}
