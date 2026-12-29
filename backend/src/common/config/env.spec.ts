import { getAllowedOrigins, getDbSsl } from './env';

describe('env', () => {
  it('treats DB_SSL=false as SSL off', () => {
    expect(getDbSsl({ DB_SSL: 'false' })).toBe(false);
    expect(getDbSsl({})).toBe(false);
  });

  it('verifies the certificate unless told otherwise', () => {
    expect(getDbSsl({ DB_SSL: 'true' })).toEqual({ rejectUnauthorized: true });
    expect(
      getDbSsl({ DB_SSL: 'true', DB_SSL_REJECT_UNAUTHORIZED: 'false' }),
    ).toEqual({ rejectUnauthorized: false });
  });

  it('does not allow localhost in production', () => {
    const origins = getAllowedOrigins({ NODE_ENV: 'production' });
    expect(origins).toContain('https://sonkar8470.github.io');
    expect(origins.some((o) => o.includes('localhost'))).toBe(false);
    expect(getAllowedOrigins({ CORS_ORIGINS: 'https://a.com/, ' })).toEqual([
      'https://a.com',
    ]);
  });
});
