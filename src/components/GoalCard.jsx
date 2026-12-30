import { Plus, Trash2 } from "lucide-react";

export function GoalCard({
  goal,
  updateId,
  updateDraft,
  onUpdateDraftChange,
  onAddUpdate,
  onToggleGoal,
  onDeleteGoal,
  extraActions,
  updateActionRenderer
}) {
  return (
    <article className={`goal-card ${goal.completed ? "goal-complete" : ""}`}>
      <div className="goal-card-top">
        <span className={`goal-type ${goal.type === "Long-term" ? "long" : ""}`}>
          {goal.type}
        </span>

        <div className="goal-actions">
          {extraActions}
          <button
            type="button"
            className="icon-btn"
            aria-label={`Delete goal ${goal.title}`}
            onClick={() => onDeleteGoal(goal.id)}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <h3>{goal.title}</h3>

      {goal.nextStep && (
        <div className="goal-detail">
          <span>Next step</span>
          <p>{goal.nextStep}</p>
        </div>
      )}

      {goal.todayAction && (
        <div className="goal-detail today-action">
          <span>Today's action</span>
          <p>{goal.todayAction}</p>
        </div>
      )}

      <div className="update-area">
        <label className="field-label" htmlFor={updateId}>
          What did you do today?
        </label>

        <textarea
          id={updateId}
          rows={2}
          placeholder="Write a small action or progress update..."
          value={updateDraft}
          onChange={(e) => onUpdateDraftChange(goal.id, e.target.value)}
        />

        <button
          type="button"
          className="subtle-btn"
          onClick={() => onAddUpdate(goal.id)}
        >
          <Plus size={14} aria-hidden="true" /> Add progress update
        </button>
      </div>

      {goal.updates?.length > 0 && (
        <div className="updates-list">
          <strong>Progress log</strong>
          {goal.updates.map((u, i) => (
            <div className="update-log-item" key={u.id || `${goal.id}-update-${i}`}>
              <p>
                <span>{u.date}</span>
                {u.text}
              </p>
              {updateActionRenderer?.(goal.id, i, u)}
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        className={`complete-goal-btn ${goal.completed ? "completed" : ""}`}
        onClick={() => onToggleGoal(goal.id)}
        aria-pressed={goal.completed}
      >
        {goal.completed ? "Goal completed" : "Mark goal as completed"}
      </button>
    </article>
  );
}
