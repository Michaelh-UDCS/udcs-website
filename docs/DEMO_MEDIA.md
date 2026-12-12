# Demo Route Media Guide (`/demo`)

The `/demo` route renders high-polish CSS/SVG blueprint backdrops by default and keeps `<audio>` idle until licensed/generated media assets are dropped in and enabled. This prevents broken video requests or console 404s during development and static builds.

## 1. Placing Media Files

Place optional media files in `public/assets/`:

- `public/assets/hero-blueprint.mp4` — Loopable dark-mode blueprint-to-ERP hero backdrop (`<video data-ud-video="heroVideo">`).
- `public/assets/workflow-factory.mp4` — Loopable glass factory floor backdrop for Section 3 (`<video data-ud-video="workflowVideo">`).
- `public/assets/pure-imagination.mp3` — **Licensed** instrumental audio track for the bottom-right Atmosphere toggle. You must supply a properly licensed `.mp3` file locally; never commit or distribute unlicensed copyrighted audio.

## 2. Enabling Media Flags

Edit `public/media-manifest.json` at the `public/` root (not inside `public/assets/`, because the build allowlist prunes non-allowlisted files from `dist/assets/`):

```json
{
  "heroVideo": true,
  "workflowVideo": true,
  "atmosphereAudio": true
}
```

Set only the flags corresponding to files you have actually placed in `public/assets/`. The vanilla JS island (`src/islands/demo.ts`) fetches `/media-manifest.json` with `cache: 'no-cache'` and activates only the media whose flag is `true` (respecting `prefers-reduced-motion` and `Save-Data` for background video).

## 3. Immutable Caching Note (Firebase Hosting)

`firebase.json` serves `/assets/**` with `Cache-Control: public, max-age=31536000, immutable`. If you ever replace an already-deployed `.mp4` or `.mp3` in production, give the replacement file a **new filename** (e.g., `hero-blueprint-v2.mp4`) and update `data-src` / the audio URL so returning visitors receive the updated asset instead of a 1-year cached copy.
