/** Env values are always strings, so 'false' must be parsed, never used as a boolean. */
export function parseBool(value: string | undefined, fallback = false) {
  if (value === undefined || value.trim() === '') return fallback;
  return ['true', '1', 'yes'].includes(value.trim().toLowerCase());
}

/**
 * DB_SSL=true turns SSL on and verifies the server certificate.
 * DB_SSL_REJECT_UNAUTHORIZED=false is only for hosts with a private CA.
 */
export function getDbSsl(env: NodeJS.ProcessEnv = process.env) {
  if (!parseBool(env.DB_SSL)) return false;
  return {
    rejectUnauthorized: parseBool(env.DB_SSL_REJECT_UNAUTHORIZED, true),
  };
}

const DEFAULT_ORIGINS = [
  'https://bhaktigurukul.com',
  'https://www.bhaktigurukul.com',
  'https://sonkar8470.github.io',
  'https://bhaktigurukul.lovable.app',
];

const LOCAL_ORIGINS = ['http://localhost:8080', 'http://localhost:4173'];

/** CORS_ORIGINS (comma separated) replaces the defaults when it is set. */
export function getAllowedOrigins(env: NodeJS.ProcessEnv = process.env) {
  const configured = (env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (configured.length) return configured;
  return env.NODE_ENV === 'production'
    ? DEFAULT_ORIGINS
    : [...DEFAULT_ORIGINS, ...LOCAL_ORIGINS];
}

export function getUploadDir(env: NodeJS.ProcessEnv = process.env) {
  return env.UPLOAD_DIR?.trim() || 'uploads';
}
