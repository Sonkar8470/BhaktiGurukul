import sanitizeHtml from 'sanitize-html';

/** The website prints this HTML as it is, so scripts and event handlers are removed. */
export function sanitizeRichHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'div', 'span', 'br', 'hr'],
      ...['b', 'strong', 'i', 'em', 'u', 's', 'sub', 'sup', 'blockquote'],
      ...['ul', 'ol', 'li', 'a', 'img', 'figure', 'figcaption', 'pre', 'code'],
      ...['table', 'thead', 'tbody', 'tr', 'th', 'td', 'iframe'],
    ],
    allowedAttributes: {
      a: ['href', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height'],
      iframe: ['src', 'width', 'height', 'title', 'allowfullscreen'],
      td: ['colspan', 'rowspan'],
      th: ['colspan', 'rowspan'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
    allowProtocolRelative: false,
    allowedIframeHostnames: ['www.youtube.com', 'www.youtube-nocookie.com'],
    transformTags: {
      a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }),
    },
  });
}
