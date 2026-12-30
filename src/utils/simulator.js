import { CHART_COLORS } from "../constants/theme.js";
import { SIMULATOR_BASELINES } from "../constants/simulator.js";

export function calculateRoutineSimulation(scenario) {
  const study = Number(scenario?.study) || 0;
  const sleep = Number(scenario?.sleep) || 0;
  const exercise = Number(scenario?.exercise) || 0;
  const screen = Number(scenario?.screen) || 0;

  const extraStudy = (study - SIMULATOR_BASELINES.studyPerDay) * 7;
  const screenSaved = (SIMULATOR_BASELINES.screenPerDay - screen) * 7;
  const sleepDifference = sleep - SIMULATOR_BASELINES.sleepPerNight;

  const studyWeek = study * 7;
  const sleepWeek = sleep * 7;
  const screenWeek = screen * 7;
  const exerciseHours = exercise * 1;
  const routineTotal = studyWeek + sleepWeek + screenWeek + exerciseHours;

  const routineDonut = [
    {
      name: "Study",
      label: "Study",
      value: Math.max(studyWeek, 0.01),
      display: `${studyWeek.toFixed(1)} hrs / week`,
      detail: `${extraStudy >= 0 ? "+" : ""}${extraStudy.toFixed(1)} hrs vs a 1.5 hr/day baseline`,
      fill: CHART_COLORS.study
    },
    {
      name: "Sleep",
      label: "Sleep",
      value: Math.max(sleepWeek, 0.01),
      display: `${sleep} hrs / night`,
      detail: `${sleepDifference >= 0 ? "+" : ""}${sleepDifference} hrs vs a 7-hour night`,
      fill: CHART_COLORS.sleep
    },
    {
      name: "Exercise",
      label: "Exercise",
      value: Math.max(exerciseHours, 0.01),
      display: `${exercise} days / week`,
      detail: "Your selected movement target for the week",
      fill: CHART_COLORS.exercise
    },
    {
      name: "Screen",
      label: "Screen",
      value: Math.max(screenWeek, 0.01),
      display: `${screenWeek.toFixed(1)} hrs / week`,
      detail: `${screenSaved.toFixed(1)} hrs saved vs a 6 hr/day baseline`,
      fill: CHART_COLORS.screen
    }
  ];

  const wakingHours = Math.max(24 - sleep, 0.1);
  const focusHours = Math.min(study + exercise * (1 / 7), wakingHours);
  const screenShare = Math.min(screen, Math.max(wakingHours - focusHours, 0));
  const freeHours = Math.max(wakingHours - focusHours - screenShare, 0);

  const balanceDonut = [
    {
      name: "Focus",
      label: "Focus & movement",
      value: Math.max(focusHours, 0.01),
      display: `${focusHours.toFixed(1)} hrs / day`,
      detail: "Study plus a share of exercise time in your waking day",
      fill: CHART_COLORS.focus
    },
    {
      name: "Screen",
      label: "Screen time",
      value: Math.max(screenShare, 0.01),
      display: `${screen} hrs / day`,
      detail: "Leisure and device time in the waking day",
      fill: CHART_COLORS.screen
    },
    {
      name: "Free",
      label: "Open time",
      value: Math.max(freeHours, 0.01),
      display: `${freeHours.toFixed(1)} hrs / day`,
      detail: "Waking hours left for meals, people, and rest",
      fill: CHART_COLORS.rest
    }
  ];

  const isBalanced = study >= 2 && sleep >= 7 && screen <= 5;
  const message = isBalanced
    ? "Your proposed routine makes room for focus, rest and balance."
    : "Try one realistic adjustment at a time. A routine should support your life, not overwhelm it.";

  return {
    extraStudy,
    screenSaved,
    sleepDifference,
    routineTotal,
    wakingHours,
    focusHours,
    freeHours,
    routineDonut,
    balanceDonut,
    isBalanced,
    message
  };
}
