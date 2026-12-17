# GuitarLessons

Live site: https://guitarlessons.onrender.com/

## Deploy to Render

1. Push this folder to a GitHub repository.
2. On https://render.com choose **New > Blueprint** (uses `render.yaml`) or **New > Web Service**, select the repo and set the runtime to **Docker**.
3. Name the service `guitarlessons` so the URL is `https://guitarlessons.onrender.com`.
4. Deploy. Render sets `PORT` automatically; the app listens on it.

## Local

```
pnpm install
pnpm start
```

Requires Node 26+. Settings live in `config.json`; per-deployment values go in `.env` (see `.env.example`).

Licensed under AGPL-3.0 (see LICENSE).
