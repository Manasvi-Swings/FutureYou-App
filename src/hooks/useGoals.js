import { useEffect, useState } from "react";
import { GOALS_STORAGE_KEY } from "../constants/theme.js";
import { createId } from "../utils/id.js";
import { readStorage, writeStorage } from "../utils/storage.js";

export function useGoals(dateKey, onAnnounce) {
  const [goals, setGoals] = useState(() => {
    const saved = readStorage(GOALS_STORAGE_KEY, []);
    return Array.isArray(saved) ? saved : [];
  });

  useEffect(() => {
    writeStorage(GOALS_STORAGE_KEY, goals);
  }, [goals]);

  const completedGoalsCount = goals.filter((g) => g.completed).length;
  const goalProgress = goals.length
    ? Math.round((completedGoalsCount / goals.length) * 100)
    : 0;

  function addGoal({ title, type = "Short-term", nextStep = "", todayAction = "" }) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return false;
    setGoals((current) => [
      ...current,
      {
        id: createId("goal"),
        title: trimmedTitle,
        type: type === "Long-term" ? "Long-term" : "Short-term",
        nextStep: nextStep.trim(),
        todayAction: todayAction.trim(),
        updates: [],
        completed: false
      }
    ]);
    onAnnounce?.(`Saved goal ${trimmedTitle}.`);
    return true;
  }

  function updateGoal(id, fields) {
    const nextTitle = typeof fields.title === "string" ? fields.title.trim() : null;
    if (nextTitle === "") return false;
    setGoals((current) =>
      current.map((g) =>
        g.id === id
          ? {
              ...g,
              ...(nextTitle !== null ? { title: nextTitle } : {}),
              ...(fields.type ? { type: fields.type } : {}),
              ...(typeof fields.nextStep === "string" ? { nextStep: fields.nextStep.trim() } : {}),
              ...(typeof fields.todayAction === "string"
                ? { todayAction: fields.todayAction.trim() }
                : {})
            }
          : g
      )
    );
    onAnnounce?.("Goal updated.");
    return true;
  }

  function addGoalUpdate(id, text) {
    const trimmed = String(text || "").trim();
    if (!trimmed) return false;
    setGoals((current) =>
      current.map((g) =>
        g.id === id
          ? {
              ...g,
              updates: [
                ...(g.updates || []),
                { id: createId("update"), text: trimmed, date: dateKey }
              ]
            }
          : g
      )
    );
    onAnnounce?.("Added progress update.");
    return true;
  }

  function deleteGoalUpdate(goalId, updateIndex) {
    setGoals((current) =>
      current.map((g) =>
        g.id === goalId
          ? {
              ...g,
              updates: (g.updates || []).filter((_, index) => index !== updateIndex)
            }
          : g
      )
    );
    onAnnounce?.("Removed progress update.");
  }

  function toggleGoal(id) {
    setGoals((current) =>
      current.map((g) => {
        if (g.id !== id) return g;
        const nextCompleted = !g.completed;
        onAnnounce?.(`Goal ${g.title} marked ${nextCompleted ? "completed" : "active"}.`);
        return { ...g, completed: nextCompleted };
      })
    );
  }

  function deleteGoal(id) {
    setGoals((current) => {
      const target = current.find((g) => g.id === id);
      if (target) onAnnounce?.(`Removed goal ${target.title}.`);
      return current.filter((g) => g.id !== id);
    });
  }

  function replaceGoals(nextGoals) {
    if (Array.isArray(nextGoals)) setGoals(nextGoals);
  }

  return {
    goals,
    completedGoalsCount,
    goalProgress,
    addGoal,
    updateGoal,
    addGoalUpdate,
    deleteGoalUpdate,
    toggleGoal,
    deleteGoal,
    replaceGoals
  };
}
