# Midnight Slimes 🌙

Custom handmade slime from Austin, TX. Static site deployed to **Cloudflare Workers** with the custom domain `midnightslimes.com`.

## Local preview

Any static server works:

```sh
npx serve public
# or
python3 -m http.server -d public 8080
```

## Deploy

1. Log in to Cloudflare (one time):

   ```sh
   npx wrangler login
   ```

2. Deploy — this uploads `public/` and attaches the custom domains from `wrangler.jsonc`:

   ```sh
   npx wrangler deploy
   ```

The custom domains (`midnightslimes.com`, `www.midnightslimes.com`) must already be zones in the same Cloudflare account. On first deploy Wrangler will register them for the worker; DNS records are managed automatically.

## Structure

```
public/          site files served by Cloudflare (index, 404, styles, script, assets)
wrangler.jsonc   deployment config (worker name, asset dir, custom domains)
```
