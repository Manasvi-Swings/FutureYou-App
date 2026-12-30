import { useEffect, useState } from "react";
import {
  HABITS_STORAGE_KEY,
  HABIT_HISTORY_KEY,
  HABIT_LAST_DATE_KEY,
  INITIAL_HABITS
} from "../constants/habits.js";
import { createId } from "../utils/id.js";
import { readStorage, writeStorage } from "../utils/storage.js";
import { calculateStreak } from "../utils/streaks.js";

function loadHabitsForDate(dateKey) {
  const saved = readStorage(HABITS_STORAGE_KEY, INITIAL_HABITS);
  const base = Array.isArray(saved) ? saved : INITIAL_HABITS;
  const lastDate = readStorage(HABIT_LAST_DATE_KEY, null);
  if (lastDate && lastDate !== dateKey) {
    return base.map((h) => ({ ...h, done: false }));
  }
  return base;
}

export function useHabits(dateKey, onAnnounce) {
  const [habits, setHabits] = useState(() => loadHabitsForDate(dateKey));

  const [habitHistory, setHabitHistory] = useState(() => {
    const saved = readStorage(HABIT_HISTORY_KEY, {});
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  });

  useEffect(() => {
    writeStorage(HABIT_LAST_DATE_KEY, dateKey);
  }, [dateKey]);

  useEffect(() => {
    writeStorage(HABITS_STORAGE_KEY, habits);
  }, [habits]);

  useEffect(() => {
    writeStorage(HABIT_HISTORY_KEY, habitHistory);
  }, [habitHistory]);

  function syncHistory(nextHabits) {
    const count = nextHabits.filter((h) => h.done).length;
    setHabitHistory((current) => {
      if (current[dateKey] === count) return current;
      return { ...current, [dateKey]: count };
    });
  }

  const completedCount = habits.filter((h) => h.done).length;
  const habitProgress = habits.length
    ? Math.round((completedCount / habits.length) * 100)
    : 0;
  const streak = calculateStreak(
    { ...habitHistory, [dateKey]: completedCount },
    dateKey,
    1
  );

  function addHabit(name, category = "Personal") {
    const trimmed = name.trim();
    if (!trimmed) return false;
    setHabits((current) => {
      const next = [
        ...current,
        {
          id: createId("habit"),
          name: trimmed,
          category,
          done: false,
          custom: true
        }
      ];
      syncHistory(next);
      return next;
    });
    onAnnounce?.(`Added habit ${trimmed}.`);
    return true;
  }

  function toggleHabit(id) {
    setHabits((current) => {
      const next = current.map((h) => {
        if (h.id !== id) return h;
        const nextDone = !h.done;
        onAnnounce?.(`${h.name} marked ${nextDone ? "completed" : "incomplete"}.`);
        return { ...h, done: nextDone };
      });
      syncHistory(next);
      return next;
    });
  }

  function updateHabit(id, updates) {
    const nextName = typeof updates.name === "string" ? updates.name.trim() : null;
    if (nextName === "") return false;
    setHabits((current) =>
      current.map((h) =>
        h.id === id
          ? {
              ...h,
              ...(nextName !== null ? { name: nextName } : {}),
              ...(updates.category ? { category: updates.category } : {})
            }
          : h
      )
    );
    onAnnounce?.("Habit updated.");
    return true;
  }

  function deleteHabit(id) {
    setHabits((current) => {
      const target = current.find((h) => h.id === id);
      if (target) onAnnounce?.(`Removed habit ${target.name}.`);
      const next = current.filter((h) => h.id !== id);
      syncHistory(next);
      return next;
    });
  }

  function resetTodayHabits() {
    setHabits((current) => {
      const next = current.map((h) => ({ ...h, done: false }));
      syncHistory(next);
      return next;
    });
    onAnnounce?.("Reset all habits for today.");
  }

  function replaceHabits(nextHabits, nextHistory) {
    if (Array.isArray(nextHabits)) setHabits(nextHabits);
    if (nextHistory && typeof nextHistory === "object") setHabitHistory(nextHistory);
  }

  return {
    habits,
    habitHistory,
    completedCount,
    habitProgress,
    streak,
    addHabit,
    toggleHabit,
    updateHabit,
    deleteHabit,
    resetTodayHabits,
    replaceHabits
  };
}
