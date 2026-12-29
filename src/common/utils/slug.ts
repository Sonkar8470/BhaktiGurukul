import { randomBytes } from 'crypto';
import slugify from 'slugify';

/** Hindi/Marathi titles have no Latin letters, so they get a short random slug. */
export function toSlug(title: string, prefix: string) {
  const slug = slugify(title, { lower: true, strict: true, trim: true })
    .slice(0, 280)
    .replace(/-+$/, '');
  return slug || `${prefix}-${randomBytes(4).toString('hex')}`;
}
