export function generateDailyNote(habits = [], goals = [], dateKey = "") {
  const completedHabits = habits.filter((h) => h.done);
  const activeGoal = goals.find((g) => !g.completed);
  const completedGoal = goals.find((g) => g.completed);

  const updates = goals.flatMap((g) =>
    (g.updates || []).map((update) => ({
      ...update,
      goalTitle: g.title
    }))
  );

  const latestUpdate = updates.sort((a, b) =>
    String(b.date || "").localeCompare(String(a.date || ""))
  )[0];

  const messages = [];

  if (completedHabits.length) {
    messages.push(
      `You followed through on ${completedHabits.length} ${completedHabits.length === 1 ? "habit" : "habits"} today. Small promises count.`
    );
  }

  if (activeGoal) {
    messages.push(
      activeGoal.nextStep
        ? `Your goal, ${activeGoal.title}, is still in progress. Your next step is ${activeGoal.nextStep}.`
        : `You're still making room for ${activeGoal.title}. Choose one small action to move it forward.`
    );
  }

  if (latestUpdate) {
    messages.push(
      `You recently made progress on ${latestUpdate.goalTitle}: "${latestUpdate.text}". Take a moment to recognise that.`
    );
  }

  if (completedGoal) {
    messages.push(
      `You completed ${completedGoal.title}. Pause and give yourself credit before moving to the next thing.`
    );
  }

  if (!messages.length) {
    return "You don't need a perfect plan today. Start with one small promise to yourself and build from there.";
  }

  const numericKey = Number(String(dateKey).replace(/\D/g, "")) || 0;
  return messages[numericKey % messages.length];
}
