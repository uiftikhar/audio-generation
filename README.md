## 🎙️ Meeting Audio Service

Generate realistic multi‑speaker meeting audio from transcripts using the ElevenLabs API. Includes a CLI for quick generation and optional HTTP endpoints for programmatic access.

### ✨ Features

- **Multi‑speaker synthesis** with automatic voice assignment
- **Natural pacing and pauses** inferred from transcript content
- **Emotion and tone heuristics** for more lifelike speech
- **Batch processing** for directories of transcripts
- **MP3/WAV output** to `generated_audio/`
- **Optional REST API** with endpoints for generation, status, and voices

## 🚀 Quick start

### Prerequisites

- Node.js 18+
- FFmpeg installed on your system
  - macOS: `brew install ffmpeg`
  - Ubuntu/Debian: `sudo apt install ffmpeg`
  - Windows (Chocolatey): `choco install ffmpeg`
- ElevenLabs API key

### Install

```bash
npm install
```

### Configure environment

Create a `.env` file in the project root (see `.env.example`):

```bash
ELEVENLABS_API_KEY=your_elevenlabs_api_key
AUDIO_OUTPUT_DIR=./generated_audio
PORT=3000
HOST=localhost
NODE_ENV=development
```

## ✅ Generate audio (CLI)

The CLI works out‑of‑the‑box and is the quickest way to try the service.

```bash
# Single file
npx ts-node src/meeting-audio/cli/generate-meeting-audio.ts -i transcripts/sample.txt

# Batch all .txt files in a directory
npx ts-node src/meeting-audio/cli/generate-meeting-audio.ts -b -i transcripts

# WAV output
npx ts-node src/meeting-audio/cli/generate-meeting-audio.ts -i transcripts/sample.txt -f wav
```

Outputs are written to `generated_audio/` (ignored by Git). Example: `generated_audio/PDP_meeting.mp3`.

## 🌐 Optional HTTP API

By default, the Nest app starts without the meeting‑audio module mounted. If you want the HTTP endpoints, add the configuration and module imports to `src/app.module.ts`.

1) Import the config module:

```ts
import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';

@Module({
  imports: [ConfigModule],
})
export class AppModule {}
```

2) Mount the meeting‑audio module:

```ts
import { MeetingAudioModule } from './meeting-audio/meeting-audio.module';

@Module({
  imports: [ConfigModule, MeetingAudioModule],
})
export class AppModule {}
```

3) Start the server:

```bash
npm run start:dev
```

### Endpoints

- POST `/meeting-audio/generate-from-transcript`
- POST `/meeting-audio/generate-from-file`
- POST `/meeting-audio/generate-with-custom-voices`
- POST `/meeting-audio/batch-generate`
- POST `/meeting-audio/upload-and-generate` (multipart)
- GET  `/meeting-audio/voices`
- POST `/meeting-audio/test-voice/:voiceId`
- GET  `/meeting-audio/status/:meetingId`
- GET  `/meeting-audio/output-directory`
- GET  `/health`, GET `/health/ready`

Example: generate from transcript text

```bash
curl -X POST http://localhost:3000/meeting-audio/generate-from-transcript \
  -H "Content-Type: application/json" \
  -d '{
    "transcript_text": "[Alex]: Hello team.\n[Priya]: Great, I have updates.",
    "meeting_id": "test_meeting_001",
    "meeting_type": "general_meeting",
    "output_format": "mp3"
  }'
```

### Swagger (optional)

If you want Swagger docs, enable them in `src/main.ts` (standard Nest setup). The docs will be available at `/api` when enabled.

## 📝 Transcript format

Each line should be a speaker label followed by content:

```
[Speaker Name]: Their sentence here.
Another Speaker: Response here.
```

Examples can be found in `transcripts/` and `guides/transcripts/`.

## 🧠 How it works

- Parses transcripts into segments with speaker, emotion and pace hints
- Calls ElevenLabs Text‑to‑Speech per segment
- Concatenates segments with natural silences using FFmpeg

Core services:

- `TranscriptParserService`: parsing, emotion/pace heuristics, voice assignment
- `AudioGenerationService`: orchestration and ElevenLabs client
- `AudioProcessingService`: FFmpeg‑based concatenation and utilities

## 🔧 Development

Project structure (relevant parts):

```
src/meeting-audio/
├── cli/generate-meeting-audio.ts
├── dto/
├── interfaces/
├── services/
│   ├── audio-generation.service.ts
│   ├── audio-processing.service.ts
│   └── transcript-parser.service.ts
├── meeting-audio.controller.ts
└── meeting-audio.module.ts
```

Useful scripts:

```bash
npm run start:dev   # dev server
npm run build       # compile to dist/
npm run test        # unit tests
```

## ❗ Troubleshooting

- **Missing API key**: Ensure `ELEVENLABS_API_KEY` is set in your environment or `.env`.
- **FFmpeg not found**: Install FFmpeg and ensure it is on your PATH.
- **Rate limits (429)**: The service applies small delays; heavy use may still hit limits—consider upgrading your ElevenLabs plan.
- **Invalid transcript format**: Use `[Speaker]: text` per line. Empty lines are ignored.

## 📄 License

UNLICENSED

## 🙌 Acknowledgements

- Built with NestJS
- Text‑to‑Speech by ElevenLabs


