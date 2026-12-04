import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const input = process.argv[2] ?? "production/episodes/episode-001/voiceover.txt";
const voiceDir = path.join(root, "production/voice");
const text = (await fs.readFile(path.join(root, input), "utf8")).trim();
const apiKey = process.env.ELEVENLABS_API_KEY;
const voiceId = process.env.ELEVENLABS_VOICE_ID;

if (!apiKey || !voiceId) {
  throw new Error("Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID in GitHub Actions Secrets.");
}
if (!text) throw new Error("Voice-over script is empty.");

const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, {
  method: "POST",
  headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
  body: JSON.stringify({
    text,
    model_id: "eleven_multilingual_v2",
    voice_settings: { stability: 0.48, similarity_boost: 0.78, style: 0.18, use_speaker_boost: true }
  })
});
if (!response.ok) throw new Error(`ElevenLabs request failed (${response.status}): ${await response.text()}`);
const payload = await response.json();
if (!payload.audio_base64 || !payload.alignment) throw new Error("TTS response is missing audio_base64 or alignment.");

await fs.mkdir(voiceDir, { recursive: true });
await fs.writeFile(path.join(voiceDir, "voice.mp3"), Buffer.from(payload.audio_base64, "base64"));

const chars = payload.alignment.characters ?? [];
const starts = payload.alignment.character_start_times_seconds ?? [];
const ends = payload.alignment.character_end_times_seconds ?? [];
if (!chars.length || chars.length !== starts.length || chars.length !== ends.length) {
  throw new Error("Invalid character alignment returned by TTS provider.");
}
const words = [];
let current = "";
let wordStart = null;
let wordEnd = null;
for (let i = 0; i < chars.length; i++) {
  const ch = chars[i];
  if (/\\s/.test(ch)) {
    if (current.trim() && wordStart !== null) words.push({ word: current, s: wordStart, e: wordEnd });
    current = "";
    wordStart = null;
    wordEnd = null;
    continue;
  }
  if (wordStart === null) wordStart = Number(starts[i]);
  current += ch;
  wordEnd = Number(ends[i]);
}
if (current.trim() && wordStart !== null) words.push({ word: current, s: wordStart, e: wordEnd });
await fs.writeFile(path.join(voiceDir, "words.json"), JSON.stringify(words, null, 2) + "\\n");
console.log(`Generated ${words.length} word cues. Audio: production/voice/voice.mp3`);
