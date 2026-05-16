# Mock Interview Helper

This is an ethical Railway-ready interview practice app. It has one focused screen: speak or type an interviewer question, choose the closest matching question, and get a very simple local answer.

No OpenAI, no paid APIs, no cloud services, no login/register, and no required `.env` file.

## Features

- Single-screen interview question answer coach
- Type or speak the interviewer question with Browser `SpeechRecognition` / `webkitSpeechRecognition`
- Local matching against a 162-question interview bank
- Closest matching questions appear instantly for the user to choose
- Simple English and Hinglish answers with small examples
- Category and difficulty filters
- Copy answer button
- Simple light responsive UI
- Railway-ready Express server with `/api/health`

## Tech Stack

- Frontend: React, Vite, TypeScript, TailwindCSS
- UI: TailwindCSS with plain responsive controls
- Backend: Node.js, Express
- Answer logic: deterministic local keyword/category/similarity matching
- Deployment: Railway config, Dockerfile, GitHub Actions CI

## Local Setup

```bash
npm install
npm run dev
```

The dev command starts:

- Express server at `http://localhost:4000`
- Vite app at `http://localhost:5173`

Open `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run start
```

The production server listens on `0.0.0.0:$PORT` and serves `client/dist`.

## Railway Deployment

1. Push this repository to GitHub.
2. Create a Railway project from the GitHub repo.
3. Railway uses `railway.json`.
4. No environment variables are required.

Railway provides `PORT` automatically.

Health check path:

```text
/api/health
```

## Docker

```bash
docker build -t mockmate-ai .
docker run -p 4000:4000 -e PORT=4000 mockmate-ai
```

## Scripts

```bash
npm run dev       # local server + Vite
npm run check     # TypeScript check
npm run build     # Vite production build
npm run start     # Express production server
npm run preview   # build then serve production app locally
```

## Architecture

```text
/client
  /src
    /components   reusable button/card UI
    /data         local question bank
    /hooks        SpeechRecognition integration
    /pages        single interview coach screen
    /types        shared TypeScript types
    /utils        local matching and answer helper
/server
  index.js        Express health endpoint and static app serving
```

## Local Answer Helper

The engine in `client/src/utils/interviewEngine.ts` is deterministic and local:

- tokenizes interviewer questions
- detects likely category
- matches against question keywords and ideal answers
- ranks close local question matches
- returns the best answer and key terms

No external service is called.

## Ethical Boundary

This app is for practice only. It does not include hidden overlays, stealth behavior, monitoring bypasses, invisible windows, proctoring evasion, or real-interview cheating features.
