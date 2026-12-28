# Janata Masala website

Vite + React. For now the site shows one full-screen "coming soon" video: the 16:9 version on wide screens and the 9:16 version on upright screens.

## Put it live on Hostinger from GitHub

### Option A: Hostinger builds the site (recommended)

1. Upload the contents of this folder to a GitHub repo, with `package.json` at the top level.
2. In hPanel: **Websites > Add Website > Push your code, we host it > Connect with GitHub**, then pick the repo.
3. Check the settings: framework **Vite**, Node **22**, build command `npm run build`, output directory `dist`.
4. Click **Deploy**.

Every push to the connected branch rebuilds and updates the site.

### Option B: an existing website, using the ready-made build

1. In hPanel, open the website: **Advanced > GIT > Connect with GitHub**, then pick the repo.
2. Set **Source directory** to `dist` and leave **Deploy directory** as `public_html`.
3. Click **Deploy**.

This replaces what is in `public_html`. Hostinger does not build here, so after any code change run `npm run build` and push the updated `dist` folder too.

## Before launch

Set the live address in `.env` (`VITE_SITE_URL=https://...`), then build again. Link previews on WhatsApp and similar apps need it.

## Work on it locally

Needs Node 22.12 or newer.

    npm install
    npm run dev       # local preview while editing
    npm run build     # production files, written to dist/
    npm run preview   # check the production build

## Change the video

Replace these files, keeping the names:

- `src/assets/coming-soon-desktop.mp4` (16:9) and `src/assets/poster-desktop.jpg` (its first frame)
- `src/assets/coming-soon-mobile.mp4` (9:16) and `src/assets/poster-mobile.jpg` (its first frame)

The page background colour is in `src/index.css`.
