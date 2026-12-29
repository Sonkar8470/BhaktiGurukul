import { toSlug } from './slug';

describe('toSlug', () => {
  it('makes a readable slug', () => {
    expect(toSlug('Gita for Teens!', 'course')).toBe('gita-for-teens');
  });

  it('works for a Hindi title', () => {
    expect(toSlug('गीता', 'course')).toMatch(/^course-[0-9a-f]{8}$/);
  });
});
