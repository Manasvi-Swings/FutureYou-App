import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight, Plus, Target, TrendingUp } from "lucide-react";
import { ProgressBar } from "../components/ProgressBar.jsx";

export function TodayPage({
  pageHeadingRef,
  reduceMotion,
  dateKey,
  habits,
  completed,
  habitProgress,
  goals,
  goalProgress,
  note,
  shortLetter,
  letterVersion,
  onToggleHabit,
  onNavigate
}) {
  return (
    <>
      <motion.section
        className="hero"
        aria-labelledby="today-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.45 }}
      >
        <div>
          <h1 id="today-heading" ref={pageHeadingRef} tabIndex={-1}>
            Make today count.
          </h1>

          <button
            type="button"
            className="primary-btn"
            onClick={() => onNavigate("Future Goals")}
          >
            Work on my goals <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="hero-shape" aria-hidden="true">
          <div className="shape-circle" />
          <div className="shape-square" />
          <span>plan · act · grow</span>
        </div>
      </motion.section>

      <section className="section-heading">
        <div>
          <h2>Today, so far</h2>
        </div>
        <span className="muted">{dateKey}</span>
      </section>

      <section className="stats-grid" aria-label="Today at a glance">
        <motion.div
          className="stat-card"
          whileHover={reduceMotion ? undefined : { y: -4 }}
          transition={{ duration: 0.18 }}
        >
          <span className="stat-icon sage" aria-hidden="true"><Check /></span>
          <div>
            <strong>{completed}/{habits.length}</strong>
            <small>Habits completed</small>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          whileHover={reduceMotion ? undefined : { y: -4 }}
          transition={{ duration: 0.18 }}
        >
          <span className="stat-icon blue" aria-hidden="true"><Target /></span>
          <div>
            <strong>{goals.length}</strong>
            <small>Goals created</small>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          whileHover={reduceMotion ? undefined : { y: -4 }}
          transition={{ duration: 0.18 }}
        >
          <span className="stat-icon sand" aria-hidden="true"><TrendingUp /></span>
          <div>
            <strong>{goalProgress}%</strong>
            <small>Goals completed</small>
          </div>
        </motion.div>
      </section>

      <section className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <div className="overline">Your daily habits</div>
              <h3>Keep your promises</h3>
            </div>

            <button
              type="button"
              className="subtle-btn"
              onClick={() => onNavigate("My Habits")}
            >
              View all <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>

          <ProgressBar value={habitProgress} label="Habit completion" />
          <p className="helper-text">{habitProgress}% of today's habits completed</p>

          {habits.slice(0, 4).map((h) => (
            <button
              type="button"
              className={`habit-row ${h.done ? "is-done" : ""}`}
              key={h.id}
              onClick={() => onToggleHabit(h.id)}
              aria-pressed={h.done}
            >
              <span className="tick" aria-hidden="true"><Check size={14} /></span>
              <span>{h.name}</span>
            </button>
          ))}

          <button
            type="button"
            className="subtle-btn add-link"
            onClick={() => onNavigate("My Habits")}
          >
            <Plus size={15} aria-hidden="true" /> Manage habits
          </button>
        </div>

        <div className="right-stack">
          <div className="note-panel">
            <div className="overline">A note for today</div>
            <div className="note-mark" aria-hidden="true">“</div>
            <p>{note}</p>
            <span className="note-date">Today's reminder · {dateKey}</span>
          </div>

          {goals.find((g) => !g.completed) && (
            <div className="goal-preview">
              <div className="overline">Active focus goal</div>
              <h3>{goals.find((g) => !g.completed).title}</h3>
              <p>
                {goals.find((g) => !g.completed).nextStep ||
                  goals.find((g) => !g.completed).todayAction ||
                  "Pick one small action today to keep this moving."}
              </p>
              <button
                type="button"
                className="subtle-btn"
                onClick={() => onNavigate("Future Goals")}
              >
                Open goals <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="future-preview">
            <div className="overline">A note from your future self</div>
            <h3>A little reminder of who we're becoming.</h3>

            {shortLetter.map((paragraph, index) => (
              <p key={`${letterVersion}-preview-${index}`}>{paragraph}</p>
            ))}

            <button
              type="button"
              className="light-btn"
              onClick={() => onNavigate("Future Letter")}
            >
              Read my full letter <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
