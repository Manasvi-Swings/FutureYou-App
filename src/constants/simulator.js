export const SCENARIO_STORAGE_KEY = "fy-scenario";

export const DEFAULT_SCENARIO = {
  study: 2,
  sleep: 8,
  exercise: 3,
  screen: 4
};

export const SIMULATOR_BASELINES = {
  studyPerDay: 1.5,
  sleepPerNight: 7,
  screenPerDay: 6
};

export const SLIDER_FIELDS = [
  { key: "study", label: "Study", unit: "hours / day", min: 0, max: 12 },
  { key: "sleep", label: "Sleep", unit: "hours / night", min: 3, max: 12 },
  { key: "exercise", label: "Exercise", unit: "days / week", min: 0, max: 7 },
  { key: "screen", label: "Screen time", unit: "hours / day", min: 0, max: 14 }
];

export const SCENARIO_PRESETS = [
  {
    id: "balanced",
    label: "Balanced",
    description: "Steady focus with healthy rest",
    scenario: { study: 2, sleep: 8, exercise: 3, screen: 4 }
  },
  {
    id: "deep-focus",
    label: "Deep Focus",
    description: "More study and less scrolling",
    scenario: { study: 5, sleep: 7, exercise: 3, screen: 2 }
  },
  {
    id: "recovery",
    label: "Recovery",
    description: "Extra sleep and lighter load",
    scenario: { study: 1, sleep: 9, exercise: 4, screen: 3 }
  }
];
