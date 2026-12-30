# Contributing to Future You

Thank you for contributing to **Future You**.

## Getting Started

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Copy `.env.example` to `.env` if you want to test the Gemini serverless endpoint locally:
   ```bash
   cp .env.example .env
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` — start the local development server.
- `npm run build` — build the production bundle into `dist/`.
- `npm run lint` — run `oxlint` across `src/` and `api/`.
- `npm test` — run unit tests with Node's built-in test runner (`node --test`).
- `npm run preview` — preview the production build locally.

## Project Structure

- `api/` — Vercel serverless functions (`generate-letter.js`).
- `src/constants/` — static domain defaults, keys, presets, and theme colors.
- `src/utils/` — pure helpers (dates, storage, streaks, simulation math, letter/note generators, backup transfer).
- `src/hooks/` — reusable React state and browser hooks (`useTheme`, `useHabits`, `useGoals`, `usePersistedState`, `useTodayDate`, `useKeyboardShortcuts`).
- `src/components/` — shared UI components (`Sidebar`, `Topbar`, `ProgressBar`, `ActiveDonut`, `GoalCard`, `DataControls`, `ErrorBoundary`).
- `src/pages/` — top-level workspace views (`Today`, `My Habits`, `Future Goals`, `What If?`, `Future Letter`).
- `tests/` — unit tests for utilities and serverless validation helpers.

## Conventions

- Keep changes focused and atomic.
- Respect both `day` and `night` theme CSS custom properties (`--p-*`).
- Preserve `prefers-reduced-motion`, semantic landmarks, and keyboard focus styles.
- Ensure `npm run lint`, `npm test`, and `npm run build` pass before opening a pull request.
