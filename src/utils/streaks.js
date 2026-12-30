import { shiftDateKey } from "./date.js";

export function calculateStreak(history = {}, dateKey, threshold = 1) {
  if (!dateKey || !history || typeof history !== "object") return 0;

  let streak = 0;
  let cursor = dateKey;

  // If today hasn't met the threshold yet, allow an active streak ending yesterday.
  if ((Number(history[cursor]) || 0) < threshold) {
    cursor = shiftDateKey(cursor, -1);
  }

  for (let i = 0; i < 365; i += 1) {
    const count = Number(history[cursor]) || 0;
    if (count < threshold) break;
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  return streak;
}
