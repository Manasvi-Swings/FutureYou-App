import { useId, useState } from "react";
import { motion } from "framer-motion";
import { Check, Flame, Plus, RotateCcw, Trash2 } from "lucide-react";
import { HABIT_CATEGORIES } from "../constants/habits.js";
import { ProgressBar } from "../components/ProgressBar.jsx";

export function HabitsPage({
  pageHeadingRef,
  title,
  reduceMotion,
  habits,
  completed,
  habitProgress,
  streak = 0,
  onToggleHabit,
  onAddHabit,
  onDeleteHabit,
  onResetToday
}) {
  const formIds = useId();
  const [newHabit, setNewHabit] = useState("");
  const [habitCategory, setHabitCategory] = useState("Personal");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(habits.map((h) => h.category))];
  const visibleHabits =
    activeCategory === "All"
      ? habits
      : habits.filter((h) => h.category === activeCategory);

  function handleSubmit(e) {
    e.preventDefault();
    if (onAddHabit(newHabit, habitCategory)) {
      setNewHabit("");
    }
  }

  return (
    <section className="page-wrap" aria-labelledby="habits-heading">
      <div className="overline">Build your own routine</div>
      <h1 id="habits-heading" className="page-title" ref={pageHeadingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="page-description">
        Choose the habits that matter to your life. Add, complete or remove them whenever you need.
      </p>

      <div className="panel">
        <div className="panel-heading">
          <div>
            <div className="overline">Today's progress</div>
            <h3>{completed} of {habits.length} completed</h3>
          </div>
          <div className="habits-meta">
            {streak > 0 && (
              <span className="streak-badge" aria-label={`${streak} day streak`}>
                <Flame size={14} aria-hidden="true" />
                {streak}d streak
              </span>
            )}
            <strong className="progress-number">{habitProgress}%</strong>
          </div>
        </div>

        <ProgressBar value={habitProgress} label="Habit completion for today" />

        <div className="habits-toolbar">
          <div className="filter-pills" role="group" aria-label="Filter habits by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill ${activeCategory === category ? "is-active" : ""}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {completed > 0 && onResetToday && (
            <button
              type="button"
              className="subtle-btn"
              onClick={onResetToday}
            >
              <RotateCcw size={14} aria-hidden="true" /> Reset today
            </button>
          )}
        </div>

        {visibleHabits.length === 0 ? (
          <p className="helper-text empty-filter-text">
            {habits.length === 0
              ? "No habits yet. Add your first small promise below."
              : `No habits in ${activeCategory} yet.`}
          </p>
        ) : (
          visibleHabits.map((h) => (
            <div className={`habit-row habit-manage ${h.done ? "is-done" : ""}`} key={h.id}>
              <button
                type="button"
                className="habit-toggle"
                onClick={() => onToggleHabit(h.id)}
                aria-pressed={h.done}
              >
                <span className="tick" aria-hidden="true"><Check size={14} /></span>
                <span>{h.name}<small>{h.category}</small></span>
              </button>

              <button
                type="button"
                className="icon-btn"
                aria-label={`Delete habit ${h.name}`}
                onClick={() => onDeleteHabit(h.id)}
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </div>
          ))
        )}

        <form className="inline-form" onSubmit={handleSubmit}>
          <div className="form-span overline">Create a personal habit</div>

          <div className="field">
            <label className="field-label" htmlFor={`${formIds}-habit-name`}>
              Habit name
            </label>
            <input
              id={`${formIds}-habit-name`}
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
              placeholder="e.g. Read 10 pages"
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor={`${formIds}-habit-category`}>
              Category
            </label>
            <select
              id={`${formIds}-habit-category`}
              value={habitCategory}
              onChange={(e) => setHabitCategory(e.target.value)}
            >
              {HABIT_CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>

          <motion.button
            className="primary-btn"
            type="submit"
            whileHover={reduceMotion ? undefined : { scale: 1.03 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          >
            <Plus size={16} aria-hidden="true" /> Add habit
          </motion.button>
        </form>
      </div>
    </section>
  );
}
