# English voice-over and rendering setup

## Required GitHub Actions secrets

Open **Settings → Secrets and variables → Actions → New repository secret** and add:

- `ELEVENLABS_API_KEY`: your ElevenLabs API key
- `ELEVENLABS_VOICE_ID`: the voice ID to use for English narration

Never commit API keys or paste them into source files.

## Episode 001

The English narration script is at `production/episodes/episode-001/voiceover.txt`.

The workflow:
1. Requests MP3 narration and character-level timestamps from ElevenLabs.
2. Converts narration to 48 kHz mono WAV for the original Python soundtrack engine.
3. Builds the original music, sound effects, ducking and master mix.
4. Copies the mixed WAV and per-word timing cues to `public/bridge/`.
5. Renders `BridgeShort` at 1440 x 2560 and uploads the MP4 as a 7-day GitHub Actions artifact.

## Start a render

Go to **Actions → Render animated short → Run workflow**.
- Branch: `feat/chatgpt-remotion-bootstrap`
- Composition: `BridgeShort`
- Output name: `episode-001`
- Narration: enabled

Disable narration only for a silent visual render. The narration-enabled job requires both secrets.

## Output and cost notes

The MP4 is uploaded as a workflow artifact, retained for 7 days. GitHub-hosted runner availability and usage limits depend on the repository plan and current GitHub policy. A full 2K 67.5-second 3D render can take substantially longer than the still-frame smoke test.

## Verification state

The Bridge WebGL still-frame smoke test has passed on the hosted runner. Full narration, audio mix and full-length 2K MP4 are not considered verified until a render workflow completes and its artifact is inspected.
