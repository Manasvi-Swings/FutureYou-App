export function createBackupPayload({
  habits = [],
  goals = [],
  habitHistory = {},
  letterArchive = [],
  scenario = null,
  theme = "day"
}) {
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    theme: theme === "night" ? "night" : "day",
    habits,
    goals,
    habitHistory,
    letterArchive,
    scenario
  };
}

export function validateBackupPayload(raw) {
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { ok: false, error: "That file is not valid JSON." };
    }
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, error: "Backup file must contain a JSON object." };
  }

  if (!Array.isArray(parsed.habits) && !Array.isArray(parsed.goals)) {
    return { ok: false, error: "Backup file is missing habits and goals data." };
  }

  const habits = Array.isArray(parsed.habits)
    ? parsed.habits
        .filter((h) => h && typeof h === "object" && typeof h.name === "string" && h.name.trim())
        .map((h) => ({
          id: h.id ?? `habit-${Math.random().toString(36).slice(2)}`,
          name: h.name.trim(),
          category: typeof h.category === "string" && h.category.trim() ? h.category.trim() : "Personal",
          done: Boolean(h.done),
          custom: Boolean(h.custom)
        }))
    : null;

  const goals = Array.isArray(parsed.goals)
    ? parsed.goals
        .filter((g) => g && typeof g === "object" && typeof g.title === "string" && g.title.trim())
        .map((g) => ({
          id: g.id ?? `goal-${Math.random().toString(36).slice(2)}`,
          title: g.title.trim(),
          type: g.type === "Long-term" ? "Long-term" : "Short-term",
          nextStep: typeof g.nextStep === "string" ? g.nextStep.trim() : "",
          todayAction: typeof g.todayAction === "string" ? g.todayAction.trim() : "",
          completed: Boolean(g.completed),
          updates: Array.isArray(g.updates)
            ? g.updates.filter((u) => u && typeof u === "object" && typeof u.text === "string")
            : []
        }))
    : null;

  const habitHistory =
    parsed.habitHistory && typeof parsed.habitHistory === "object" && !Array.isArray(parsed.habitHistory)
      ? parsed.habitHistory
      : null;

  const letterArchive = Array.isArray(parsed.letterArchive) ? parsed.letterArchive : null;
  const theme = parsed.theme === "night" || parsed.theme === "day" ? parsed.theme : null;
  const scenario =
    parsed.scenario && typeof parsed.scenario === "object" && !Array.isArray(parsed.scenario)
      ? {
          study: Number(parsed.scenario.study) || 2,
          sleep: Number(parsed.scenario.sleep) || 8,
          exercise: Number(parsed.scenario.exercise) || 3,
          screen: Number(parsed.scenario.screen) || 4
        }
      : null;

  return {
    ok: true,
    data: { habits, goals, habitHistory, letterArchive, theme, scenario }
  };
}
