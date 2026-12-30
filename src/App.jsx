import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_ITEMS, PAGE_TITLES } from "./constants/navigation.js";
import { DEFAULT_SCENARIO, SCENARIO_STORAGE_KEY } from "./constants/simulator.js";
import { useTheme } from "./hooks/useTheme.js";
import { useTodayDate } from "./hooks/useTodayDate.js";
import { useHabits } from "./hooks/useHabits.js";
import { useGoals } from "./hooks/useGoals.js";
import { usePersistedState } from "./hooks/usePersistedState.js";
import { useKeyboardShortcuts } from "./hooks/useKeyboardShortcuts.js";
import { generateDailyNote } from "./utils/dailyNote.js";
import { generateFutureLetter } from "./utils/futureLetter.js";
import { Sidebar } from "./components/Sidebar.jsx";
import { Topbar } from "./components/Topbar.jsx";
import { TodayPage } from "./pages/TodayPage.jsx";
import { HabitsPage } from "./pages/HabitsPage.jsx";
import { GoalsPage } from "./pages/GoalsPage.jsx";
import { WhatIfPage } from "./pages/WhatIfPage.jsx";
import { FutureLetterPage } from "./pages/FutureLetterPage.jsx";
import "./App.css";

const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 }
};

function App() {
  const [page, setPage] = useState("Today");
  const [letterVersion, setLetterVersion] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const [aiLetter, setAiLetter] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState("");

  const reduceMotion = useReducedMotion();
  const pageHeadingRef = useRef(null);

  const announce = useCallback((message) => {
    setAnnouncement(message);
  }, []);

  const { theme, isNight, toggleTheme } = useTheme();
  const { today, dateKey } = useTodayDate();
  const {
    habits,
    completedCount,
    habitProgress,
    addHabit,
    toggleHabit,
    deleteHabit
  } = useHabits(dateKey, announce);
  const {
    goals,
    completedGoalsCount,
    goalProgress,
    addGoal,
    addGoalUpdate,
    toggleGoal,
    deleteGoal
  } = useGoals(dateKey, announce);

  const [scenario, setScenario] = usePersistedState(
    SCENARIO_STORAGE_KEY,
    DEFAULT_SCENARIO,
    (value) => value && typeof value === "object" && !Array.isArray(value)
  );

  const goToPage = useCallback((nextPage) => {
    setPage(nextPage);
  }, []);

  useKeyboardShortcuts(NAV_ITEMS, goToPage);

  useEffect(() => {
    if (pageHeadingRef.current) {
      pageHeadingRef.current.focus();
    }
  }, [page]);

  const note = generateDailyNote(habits, goals, dateKey);
  const futureLetter = generateFutureLetter(habits, goals, letterVersion);
  const shortLetter = futureLetter.slice(0, 2);

  function changeScenario(key, value) {
    setScenario((current) => ({ ...current, [key]: Number(value) }));
  }

  async function generateAiLetter() {
    setIsGenerating(true);
    setAiError("");

    try {
      const response = await fetch("/api/generate-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ habits, goals })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Could not generate your letter.");
      }

      setAiLetter(data.letter);
      announce("Your AI future-self letter is ready.");
    } catch (error) {
      setAiError(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <Sidebar
        navItems={NAV_ITEMS}
        page={page}
        onNavigate={goToPage}
        isNight={isNight}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="main-content" tabIndex={-1}>
        <Topbar today={today} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            variants={PAGE_VARIANTS}
            initial={reduceMotion ? false : "initial"}
            animate="animate"
            exit={reduceMotion ? undefined : "exit"}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: "easeOut" }}
          >
            {page === "Today" && (
              <TodayPage
                pageHeadingRef={pageHeadingRef}
                reduceMotion={reduceMotion}
                dateKey={dateKey}
                habits={habits}
                completed={completedCount}
                habitProgress={habitProgress}
                goals={goals}
                goalProgress={goalProgress}
                note={note}
                shortLetter={shortLetter}
                letterVersion={letterVersion}
                onToggleHabit={toggleHabit}
                onNavigate={goToPage}
              />
            )}

            {page === "My Habits" && (
              <HabitsPage
                pageHeadingRef={pageHeadingRef}
                title={PAGE_TITLES["My Habits"]}
                reduceMotion={reduceMotion}
                habits={habits}
                completed={completedCount}
                habitProgress={habitProgress}
                onToggleHabit={toggleHabit}
                onAddHabit={addHabit}
                onDeleteHabit={deleteHabit}
              />
            )}

            {page === "Future Goals" && (
              <GoalsPage
                pageHeadingRef={pageHeadingRef}
                title={PAGE_TITLES["Future Goals"]}
                goals={goals}
                completedGoals={completedGoalsCount}
                onAddGoal={addGoal}
                onAddGoalUpdate={addGoalUpdate}
                onToggleGoal={toggleGoal}
                onDeleteGoal={deleteGoal}
              />
            )}

            {page === "What If?" && (
              <WhatIfPage
                pageHeadingRef={pageHeadingRef}
                title={PAGE_TITLES["What If?"]}
                scenario={scenario}
                onChangeScenario={changeScenario}
                onResetScenario={setScenario}
              />
            )}

            {page === "Future Letter" && (
              <FutureLetterPage
                pageHeadingRef={pageHeadingRef}
                title={PAGE_TITLES["Future Letter"]}
                today={today}
                futureLetter={futureLetter}
                letterVersion={letterVersion}
                aiLetter={aiLetter}
                aiError={aiError}
                isGenerating={isGenerating}
                goalsCount={goals.length}
                onGenerateAiLetter={generateAiLetter}
                onNextReflection={() => {
                  setAiLetter("");
                  setAiError("");
                  setLetterVersion((v) => v + 1);
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <footer className="app-footer">Future You · For You</footer>
      </main>
    </div>
  );
}

export default App;
