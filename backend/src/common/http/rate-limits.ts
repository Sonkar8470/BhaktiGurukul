const MINUTE = 60_000;

/** Every route, per IP address. */
export const DEFAULT_LIMIT = { ttl: MINUTE, limit: 300 };

/** Login, OTP and first-admin setup. */
export const AUTH_LIMIT = { default: { ttl: MINUTE, limit: 10 } };

/** Public forms (contact, enrolment). */
export const FORM_LIMIT = { default: { ttl: 10 * MINUTE, limit: 10 } };
