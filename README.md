# Remotion-Studio

A beginner-friendly Remotion video project. The starter composition is a 10-second animated title card (1920×1080, 30 FPS).

## Render automatically (no local setup required)

1. Open the **Actions** tab in this repository.
2. Select **Render first video**.
3. Press **Run workflow** and confirm.
4. When the run succeeds, open it and download the **remotion-first-video** artifact.

The artifact contains `first-video.mp4`.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
npm run start
```

To render:

```bash
npm run render
```

Output: `out/first-video.mp4`.

## Customize

Edit `src/FirstVideo.tsx` to change the title card. The composition is registered in `src/Root.tsx`.
