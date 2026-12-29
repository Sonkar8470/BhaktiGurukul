import { sanitizeRichHtml } from './sanitize-rich-html';

describe('sanitizeRichHtml', () => {
  it('keeps normal formatting', () => {
    const html = '<h2>हरे कृष्ण</h2><p><b>Bold</b></p><ul><li>One</li></ul>';
    expect(sanitizeRichHtml(html)).toBe(html);
  });

  it('removes scripts, event handlers and javascript links', () => {
    const clean = sanitizeRichHtml(
      '<script>x</script><img src="https://a.com/a.png" onerror="x"><a href="javascript:x">y</a>',
    );
    expect(clean).not.toMatch(/script|onerror/);
  });

  it('allows only YouTube frames', () => {
    expect(
      sanitizeRichHtml(
        '<iframe src="https://www.youtube.com/embed/a"></iframe>',
      ),
    ).toContain('youtube.com');
    expect(
      sanitizeRichHtml('<iframe src="https://evil.com"></iframe>'),
    ).not.toContain('evil.com');
  });
});
