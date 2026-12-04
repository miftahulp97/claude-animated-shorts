# Bridge short migration status

The original Bridge implementation has been copied into `src/videos/bridge/`:
- Bridge.tsx, world.ts, story.ts, build.ts, cast.ts, toon.ts
- paint.ts, shade.ts, lights.ts, cardshade.ts
- ink.ts, lensblur.ts, grade.ts

The Remotion root registers `BridgeShort` at 1440 x 2560, 30 fps, 2025 frames (67.5 seconds).

## Asset note

`world.ts` attempts to load optional Kenney GLB props from `public/bridge/kenney/`. Missing props are caught by the loader and the procedural geometry remains available, but the intended town/vegetation dressing is incomplete until the corresponding GLB files are supplied. The original repository currently stores no `public/bridge/kenney/` asset directory.

## Rendering note

Bridge uses custom postprocessing shaders, WebGL and canvas-generated 2D character cards. It must be rendered in a browser-capable GitHub Actions runner. The first render should be a low-resolution still/smoke test before attempting a full 2K, 67.5-second MP4.
