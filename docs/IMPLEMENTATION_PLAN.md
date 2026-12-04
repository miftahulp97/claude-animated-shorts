# ChatGPT Animated Shorts implementation plan

## Current bootstrap

- Remotion 4.0.548, React 19, TypeScript and React Three Fiber.
- 1440 x 2560, 30 fps, 60-second starter composition.
- A first animated 3D environment with a stylized character and camera movement.
- GitHub Actions validation and manual 2K render workflows.
- English voice-over asset contract.

## Next engineering phases

1. **Reproducible install** — generate and commit package-lock.json from a successful npm install; validate Node/Remotion versions.
2. **Bridge template migration** — port templates/bridge into src/bridge in dependency order. Preserve the original source until each module compiles. Audit all asset paths referenced by world/build/cast/paint before moving files.
3. **Episode data model** — define script, shot, camera, character, asset and audio cue schemas. Keep episode-specific data out of reusable renderer components.
4. **English narration** — implement a provider-neutral TTS adapter that writes voice.wav and word-level words.json. Store credentials only in GitHub Actions Secrets.
5. **Music and SFX** — adapt templates/audio to a per-episode working directory; install and pin Python dependencies; render original score and effects; mix and mux with FFmpeg.
6. **Visual QA** — run still extraction, contact sheets and short_qa.py; upload reports and previews as workflow artifacts.
7. **2K production render** — benchmark the GitHub-hosted runner first. If WebGL, memory, disk or duration limits are exceeded, move the render job to a self-hosted or larger cloud runner without changing the project interface.

## GitHub Actions notes

- `validate.yml` installs packages, typechecks and lists compositions.
- `render.yml` is manual and renders the selected composition at native 1440 x 2560.
- The current render workflow is a bootstrap smoke path, not yet the complete voice/music/SFX production pipeline.
- Enable GitHub Actions for this repository if workflows are disabled by fork/repository policy.

## Output convention

`out/<episode-id>.mp4` — H.264 MP4, 1440 x 2560, 30 fps. Uploaded as a 7-day GitHub Actions artifact.

## Important limitations

The original skill is a Claude Code workflow, not a self-executing application. ChatGPT can plan episodes, review assets and edit repository files through GitHub integration. GitHub Actions is the external execution environment. The complete Bridge short requires its referenced source assets and a validated render environment before it can be used as a production template.