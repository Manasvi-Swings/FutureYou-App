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

export function useHabits(dateKey, onAnnounce) {
  const [habits, setHabits] = useState(() => {
    const saved = readStorage(HABITS_STORAGE_KEY, INITIAL_HABITS);
    return Array.isArray(saved) ? saved : INITIAL_HABITS;
  });

  const [habitHistory, setHabitHistory] = useState(() => {
    const saved = readStorage(HABIT_HISTORY_KEY, {});
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  });

  // Auto-reset daily checkmarks when the calendar day rolls over.
  useEffect(() => {
    const lastDate = readStorage(HABIT_LAST_DATE_KEY, null);
    if (lastDate && lastDate !== dateKey) {
      setHabits((current) => current.map((h) => ({ ...h, done: false })));
      onAnnounce?.("New day started. Your daily habits have been reset.");
    }
    writeStorage(HABIT_LAST_DATE_KEY, dateKey);
  }, [dateKey, onAnnounce]);

  useEffect(() => {
    writeStorage(HABITS_STORAGE_KEY, habits);
  }, [habits]);

  useEffect(() => {
    writeStorage(HABIT_HISTORY_KEY, habitHistory);
  }, [habitHistory]);

  useEffect(() => {
    const completedCount = habits.filter((h) => h.done).length;
    setHabitHistory((current) => {
      if (current[dateKey] === completedCount) return current;
      return { ...current, [dateKey]: completedCount };
    });
  }, [habits, dateKey]);

  const completedCount = habits.filter((h) => h.done).length;
  const habitProgress = habits.length
    ? Math.round((completedCount / habits.length) * 100)
    : 0;
  const streak = calculateStreak(habitHistory, dateKey, 1);

  function addHabit(name, category = "Personal") {
    const trimmed = name.trim();
    if (!trimmed) return false;
    setHabits((current) => [
      ...current,
      {
        id: createId("habit"),
        name: trimmed,
        category,
        done: false,
        custom: true
      }
    ]);
    onAnnounce?.(`Added habit ${trimmed}.`);
    return true;
  }

  function toggleHabit(id) {
    setHabits((current) =>
      current.map((h) => {
        if (h.id !== id) return h;
        const nextDone = !h.done;
        onAnnounce?.(`${h.name} marked ${nextDone ? "completed" : "incomplete"}.`);
        return { ...h, done: nextDone };
      })
    );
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
      return current.filter((h) => h.id !== id);
    });
  }

  function resetTodayHabits() {
    setHabits((current) => current.map((h) => ({ ...h, done: false })));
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
