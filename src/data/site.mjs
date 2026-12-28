// Site settings live in data/site.json. Build settings come from the same
// environment variables the deploy workflows already pass.
import data from '../../data/site.json' with { type: 'json' };

const trim = (u) => String(u || '').replace(/\/$/, '');
export const env = process.env.BUILD_ENV || 'development';
export const isProduction = env === 'production';
export const site = {
  ...data,
  url: trim(process.env.CANONICAL_URL || process.env.SITE_URL || data.url),
};
