import { useId, useState } from "react";
import { Plus, Target } from "lucide-react";
import { GoalCard } from "../components/GoalCard.jsx";

export function GoalsPage({
  pageHeadingRef,
  title,
  goals,
  completedGoals,
  onAddGoal,
  onUpdateGoal,
  onAddGoalUpdate,
  onDeleteGoalUpdate,
  onToggleGoal,
  onDeleteGoal
}) {
  const formIds = useId();
  const [goalTitle, setGoalTitle] = useState("");
  const [goalType, setGoalType] = useState("Short-term");
  const [goalNext, setGoalNext] = useState("");
  const [goalToday, setGoalToday] = useState("");
  const [updates, setUpdates] = useState({});
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const visibleGoals = goals.filter((goal) => {
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Active" ? !goal.completed : goal.completed);
    const matchesType = typeFilter === "All" || goal.type === typeFilter;
    return matchesStatus && matchesType;
  });

  function handleSubmit(e) {
    e.preventDefault();
    const added = onAddGoal({
      title: goalTitle,
      type: goalType,
      nextStep: goalNext,
      todayAction: goalToday
    });
    if (added) {
      setGoalTitle("");
      setGoalNext("");
      setGoalToday("");
    }
  }

  function handleDraftChange(id, value) {
    setUpdates((current) => ({ ...current, [id]: value }));
  }

  function handleAddUpdate(id) {
    if (onAddGoalUpdate(id, updates[id] || "")) {
      setUpdates((current) => ({ ...current, [id]: "" }));
    }
  }

  return (
    <section className="page-wrap" aria-labelledby="goals-heading">
      <div className="overline">Turn intentions into action</div>
      <h1 id="goals-heading" className="page-title" ref={pageHeadingRef} tabIndex={-1}>
        {title}
      </h1>
      <p className="page-description">
        Big dreams become manageable when you give them a next step. Keep track of what you want and what you're doing today.
      </p>

      <div className="goal-summary-strip" aria-label="Goal summary">
        <div><strong>{goals.length}</strong><span>Total goals</span></div>
        <div><strong>{goals.filter((g) => g.type === "Short-term").length}</strong><span>Short-term</span></div>
        <div><strong>{goals.filter((g) => g.type === "Long-term").length}</strong><span>Long-term</span></div>
        <div><strong>{completedGoals}</strong><span>Completed</span></div>
      </div>

      <div className="panel goal-form-panel">
        <div className="overline">Add a new goal</div>
        <h3>What do you want to work towards?</h3>

        <form className="goal-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="field-label" htmlFor={`${formIds}-goal-title`}>
              Goal title
            </label>
            <input
              id={`${formIds}-goal-title`}
              value={goalTitle}
              onChange={(e) => setGoalTitle(e.target.value)}
              placeholder="e.g. Get better at programming"
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor={`${formIds}-goal-type`}>
              Type
            </label>
            <select
              id={`${formIds}-goal-type`}
              value={goalType}
              onChange={(e) => setGoalType(e.target.value)}
            >
              <option>Short-term</option>
              <option>Long-term</option>
            </select>
          </div>

          <div className="field field-wide">
            <label className="field-label" htmlFor={`${formIds}-goal-next`}>
              Next step
            </label>
            <input
              id={`${formIds}-goal-next`}
              value={goalNext}
              onChange={(e) => setGoalNext(e.target.value)}
              placeholder="What's your next step?"
            />
          </div>

          <div className="field field-wide">
            <label className="field-label" htmlFor={`${formIds}-goal-today`}>
              Today's action
            </label>
            <textarea
              id={`${formIds}-goal-today`}
              value={goalToday}
              onChange={(e) => setGoalToday(e.target.value)}
              placeholder="What will you do today to move towards it?"
              rows={2}
            />
          </div>

          <button className="primary-btn" type="submit">
            <Plus size={16} aria-hidden="true" /> Save goal
          </button>
        </form>
      </div>

      <div className="goal-list-heading goal-list-heading--row">
        <div>
          <div className="overline">Your personal roadmap</div>
          <h2>One step at a time</h2>
        </div>

        {goals.length > 0 && (
          <div className="goal-filters">
            <div className="filter-pills" role="group" aria-label="Filter goals by status">
              {["All", "Active", "Completed"].map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`filter-pill ${statusFilter === status ? "is-active" : ""}`}
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
            <div className="filter-pills" role="group" aria-label="Filter goals by horizon">
              {["All", "Short-term", "Long-term"].map((horizon) => (
                <button
                  key={horizon}
                  type="button"
                  className={`filter-pill ${typeFilter === horizon ? "is-active" : ""}`}
                  aria-pressed={typeFilter === horizon}
                  onClick={() => setTypeFilter(horizon)}
                >
                  {horizon}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {goals.length === 0 && (
        <div className="empty-state">
          <Target size={30} aria-hidden="true" />
          <h3>Your goals will live here.</h3>
          <p>Add your first short-term or long-term goal above.</p>
        </div>
      )}

      {goals.length > 0 && visibleGoals.length === 0 && (
        <div className="empty-state">
          <Target size={30} aria-hidden="true" />
          <h3>No matching goals</h3>
          <p>Try switching the status or horizon filter above.</p>
        </div>
      )}

      <div className="goals-list">
        {visibleGoals.map((g) => (
          <GoalCard
            key={g.id}
            goal={g}
            updateId={`${formIds}-update-${g.id}`}
            updateDraft={updates[g.id] || ""}
            onUpdateDraftChange={handleDraftChange}
            onAddUpdate={handleAddUpdate}
            onUpdateGoal={onUpdateGoal}
            onDeleteGoalUpdate={onDeleteGoalUpdate}
            onToggleGoal={onToggleGoal}
            onDeleteGoal={onDeleteGoal}
          />
        ))}
      </div>
    </section>
  );
}
