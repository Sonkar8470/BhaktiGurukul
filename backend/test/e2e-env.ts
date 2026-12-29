import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

// The tests DELETE every table, so they only ever run on a database made for them.
const name = process.env.TEST_DATABASE_NAME ?? 'bhaktigurukul_test';
if (!name.endsWith('_test')) {
  throw new Error('TEST_DATABASE_NAME must end with _test');
}

Object.assign(process.env, {
  DATABASE_HOST: process.env.TEST_DATABASE_HOST ?? '127.0.0.1',
  DATABASE_PORT: process.env.TEST_DATABASE_PORT ?? '5432',
  DATABASE_USER: process.env.TEST_DATABASE_USER ?? 'postgres',
  DATABASE_PASSWORD: process.env.TEST_DATABASE_PASSWORD ?? 'postgres',
  DATABASE_NAME: name,
  DB_SSL: 'false',
  NODE_ENV: 'test',
  JWT_SECRET: 'e2e-only-secret',
  SETUP_KEY: 'e2e-only-setup-key-123456789',
  CORS_ORIGINS: 'https://site.test',
  UPLOAD_DIR: mkdtempSync(join(tmpdir(), 'bg-uploads-')),
});
