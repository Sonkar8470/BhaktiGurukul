/** Full link to a website page. Also works when the site runs in a sub-folder (GitHub Pages). */
export function siteUrl(path: string): string {
  return `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/+$/, "")}${path}`;
}
