# Future You

**Future You** is more than a conventional habit tracker. It is a calm personal growth workspace designed to help users connect their everyday actions with their long-term aspirations and stay intentional about the person they want to become.

## Features

### 1. Future-Self Perspective
Instead of focusing only on daily tasks and reminders, Future You encourages users to reflect on the person they want to become. The **Future Letter** page generates personalised reflections locally or via Google's Gemini AI (`/api/generate-letter`) with selectable tones (`Encouraging`, `Direct`, `Reflective`), copy-to-clipboard, and a local letter archive.

### 2. Daily Habits with Streaks & Rollover
Track daily routines with automatic midnight rollover, consecutive-day streak badges, category filter pills, inline editing, and a one-click reset action.

### 3. Connecting Habits with Long-Term Goals
Manage short-term and long-term goals with status and horizon filters, inline editing, progress logs, and individual update deletion.

### 4. Interactive "What If?" Routine Simulator
Experiment with study, sleep, exercise, and screen time sliders or jump between **Balanced**, **Deep Focus**, and **Recovery** presets. Interactive donut charts show weekly totals and waking-day balance.

### 5. Local-First Privacy & Backups
All habits, goals, streaks, simulator preferences, letter archives, and theme settings stay in browser `localStorage` with no account required. Export or import your full workspace as a JSON backup right from the sidebar.

### 6. Accessible Day & Night Design
Built with light and dark themes, `prefers-reduced-motion` support, live screen-reader announcements, an error boundary, and keyboard shortcuts (`1`–`5`) for switching views.

## Getting Started

```bash
npm ci
cp .env.example .env   # Optional: add GEMINI_API_KEY for AI letters
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle with vendor chunking |
| `npm run lint` | Run `oxlint` across `src/` and `api/` |
| `npm test` | Run unit tests via `node --test` |
| `npm run preview` | Preview the production build locally |

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | For AI letters | Google Gemini API key used by `api/generate-letter.js` |
| `GEMINI_MODEL` | Optional | Model override (defaults to `gemini-3.8-flash`) |

## Project Structure

```text
api/generate-letter.js   Vercel serverless function for Gemini letters
src/constants/           Domain defaults, keys, presets, colors, navigation
src/utils/               Pure helpers (dates, storage, streaks, math, backup)
src/hooks/               Custom React hooks for state and persistence
src/components/          Shared UI components and ErrorBoundary
src/pages/               Today, My Habits, Future Goals, What If?, Future Letter
tests/                   Unit tests using Node's built-in test runner
```

## What Makes Future You Different?

Most habit trackers focus on recording what users have already done. Future You brings together **daily habits, long-term goals, routine experimentation, and AI-powered future-self reflection** in one calm experience.

> **Your future is shaped by the choices you make today. Future You helps you make those choices count.**
