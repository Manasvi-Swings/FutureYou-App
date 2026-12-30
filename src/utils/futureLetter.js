const OPENINGS = {
  encouraging: [
    "I hope you're taking a moment to appreciate how far we've come.",
    "I'm writing this while we're still learning, growing and figuring things out.",
    "I wish you could see how much the small choices we're making today matter."
  ],
  direct: [
    "Here is the honest truth about where we stand today.",
    "Consistency beats intensity, and today is another proof point.",
    "The work we repeat quietly becomes the life we live loudly."
  ],
  reflective: [
    "Looking back from a little further down the road, today feels quieter and clearer.",
    "It's strange how ordinary the days feel when we're actually building something lasting.",
    "Every season leaves a trace in the habits we decide to keep."
  ]
};

const CLOSINGS = {
  encouraging: [
    "Please keep choosing a life that feels like ours.",
    "Keep going, but don't forget to enjoy the life we're building.",
    "We don't need to be perfect. We just need to keep moving with purpose."
  ],
  direct: [
    "Do the next honest step before worrying about the tenth one.",
    "Protect your sleep, guard your focus, and keep your promises.",
    "Show up again tomorrow. That is the whole strategy."
  ],
  reflective: [
    "Be patient with the pace — growth rarely announces itself while it's happening.",
    "May we stay curious enough to keep learning and steady enough to keep going.",
    "Hold on to what felt calm and meaningful today."
  ]
};

export function generateFutureLetter(
  habits = [],
  goals = [],
  version = 0,
  tone = "encouraging"
) {
  const safeVersion = Math.abs(Number(version) || 0);
  const openingList = OPENINGS[tone] || OPENINGS.encouraging;
  const closingList = CLOSINGS[tone] || CLOSINGS.encouraging;

  const completedHabits = habits.filter((h) => h.done);
  const activeGoals = goals.filter((g) => !g.completed);
  const completedGoals = goals.filter((g) => g.completed);

  const updates = goals
    .flatMap((g) =>
      (g.updates || []).map((update) => ({
        ...update,
        goalTitle: g.title
      }))
    )
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

  const activeGoal = activeGoals.length
    ? activeGoals[safeVersion % activeGoals.length]
    : null;

  const completedGoal = completedGoals.length
    ? completedGoals[safeVersion % completedGoals.length]
    : null;

  const latestUpdate = updates.length ? updates[updates.length - 1] : null;

  const habitParagraph = completedHabits.length
    ? `Today, we followed through on ${completedHabits.map((h) => h.name).join(", ")}. I hope these routines continue to support the person we're becoming.`
    : "I hope we've become a little more consistent with the habits that help us feel well. And when we miss a day, I hope we keep beginning again.";

  const goalParagraph = activeGoal
    ? `I remember how much ${activeGoal.title} mattered to us. We were working towards it one step at a time${activeGoal.nextStep ? `, starting with ${activeGoal.nextStep}` : ""}. I hope we kept giving that goal a chance.`
    : goals.length
      ? "We've been working through the goals we set for ourselves. I hope we celebrated the progress and kept finding things that matter."
      : "I hope we've found goals that genuinely matter to us, not just things we felt pressured to achieve.";

  const progressParagraph = latestUpdate
    ? `I still remember this progress update: "${latestUpdate.text}" about ${latestUpdate.goalTitle}. I hope we never forget that meaningful progress often begins with ordinary actions.`
    : "I hope we remember that progress isn't always easy to measure. Sometimes simply trying again is an achievement.";

  const achievementParagraph = completedGoal
    ? `I'm especially proud that we completed ${completedGoal.title}. I hope we celebrated that moment instead of immediately rushing towards the next thing.`
    : "";

  return [
    openingList[safeVersion % openingList.length],
    habitParagraph,
    goalParagraph,
    progressParagraph,
    achievementParagraph,
    closingList[safeVersion % closingList.length]
  ].filter(Boolean);
}
