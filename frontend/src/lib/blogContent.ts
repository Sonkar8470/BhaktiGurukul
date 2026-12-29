/** Blog post `content` JSON from API — editor saves `{ html: string }`. */
export function getBlogHtml(body: Record<string, unknown>): string {
  if (typeof body.html === "string") return body.html;
  const legacy = body as {
    intro?: string;
    sections?: Array<{ heading: string; body: string }>;
  };
  if (legacy.intro) {
    const escape = (t: string) =>
      t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const parts = [`<p>${escape(legacy.intro)}</p>`];
    legacy.sections?.forEach((s) => {
      parts.push(`<h2>${escape(s.heading)}</h2>`);
      parts.push(`<p>${escape(s.body)}</p>`);
    });
    return parts.join("\n");
  }
  return "";
}

export function excerptFromHtml(html: string, max = 200): string {
  const stripped = stripHtml(html);
  if (stripped.length <= max) return stripped;
  return `${stripped.slice(0, max).trim()}…`;
}

export function stripHtml(html: string): string {
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    const d = document.createElement("div");
    d.innerHTML = html;
    return (d.textContent ?? "").replace(/\s+/g, " ").trim();
  }
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
