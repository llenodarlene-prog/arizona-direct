# Deployment

Arizona Direct uses a protected publishing flow:

1. Work on a feature branch.
2. Open a PR into `staging`.
3. Verify repository checks and the staging deployment.
4. Open a PR from `staging` into `main`.
5. Production deploys only from `main` through the protected `production` environment.

## Required staging environment
Variables: `DEPLOY_PORT`, `SITE_URL`, `SITE_NAME`, `PRODUCTION_URL`.
Secrets: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_ROOT` (must end in `/staging`), `DEPLOY_SSH_KEY`, `SSH_KNOWN_HOSTS`.

## Required production environment
Variables: `DEPLOY_PORT`, `SITE_URL`, `SITE_NAME`.
Secrets: `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_ROOT`, `DEPLOY_SSH_KEY`, `SSH_KNOWN_HOSTS`.

## Production gate

`npm run release:check` blocks production until `data/site.json` has all of these:

- `launch_status` set to `ready`
- `publisher`, the legal name shown in the footer and policies
- `contact_email`, a monitored address shown on Contact Us
- `privacy_reviewed` set to `true` after a qualified review of the privacy policy

`SITE_URL` must also be the HTTPS production address. `newsletter_endpoint` is optional, and the signup form stays hidden until it is set.

## Server rules

`public/.htaccess` ships with every build. It shows `404.html` for missing pages and redirects `www.arizonadirect.org` to `arizonadirect.org`.
