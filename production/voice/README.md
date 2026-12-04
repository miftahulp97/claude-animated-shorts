# Voice-over asset contract

The production voice pipeline will provide these files for each episode:

- `voice.wav`: English narration, 48 kHz, stereo or mono PCM.
- `words.json`: word-level timestamps in seconds.

Expected timestamp format:

```json
[
  { "word": "Imagine", "s": 0.12, "e": 0.48 },
  { "word": "a", "s": 0.49, "e": 0.55 },
  { "word": "world", "s": 0.56, "e": 0.94 }
]
```

Do not commit generated voice recordings or provider credentials. Store API keys in GitHub Actions Secrets. The TTS provider is intentionally kept behind an adapter so it can be selected later without changing the animation renderer.