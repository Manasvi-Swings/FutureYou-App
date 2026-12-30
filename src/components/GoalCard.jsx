import { useState } from "react";
import { Check, Pencil, Plus, Trash2, X } from "lucide-react";

export function GoalCard({
  goal,
  updateId,
  updateDraft,
  onUpdateDraftChange,
  onAddUpdate,
  onUpdateGoal,
  onDeleteGoalUpdate,
  onToggleGoal,
  onDeleteGoal
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(goal.title);
  const [editType, setEditType] = useState(goal.type);
  const [editNext, setEditNext] = useState(goal.nextStep || "");
  const [editToday, setEditToday] = useState(goal.todayAction || "");

  function startEditing() {
    setEditTitle(goal.title);
    setEditType(goal.type);
    setEditNext(goal.nextStep || "");
    setEditToday(goal.todayAction || "");
    setIsEditing(true);
  }

  function handleSave(e) {
    e.preventDefault();
    if (
      onUpdateGoal?.(goal.id, {
        title: editTitle,
        type: editType,
        nextStep: editNext,
        todayAction: editToday
      })
    ) {
      setIsEditing(false);
    }
  }

  return (
    <article className={`goal-card ${goal.completed ? "goal-complete" : ""}`}>
      <div className="goal-card-top">
        <span className={`goal-type ${goal.type === "Long-term" ? "long" : ""}`}>
          {goal.type}
        </span>

        <div className="goal-actions">
          {onUpdateGoal && !isEditing && (
            <button
              type="button"
              className="icon-btn"
              aria-label={`Edit goal ${goal.title}`}
              onClick={startEditing}
            >
              <Pencil size={15} aria-hidden="true" />
            </button>
          )}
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

      {isEditing ? (
        <form className="goal-edit-form" onSubmit={handleSave}>
          <div className="field">
            <label className="field-label" htmlFor={`${updateId}-edit-title`}>
              Goal title
            </label>
            <input
              id={`${updateId}-edit-title`}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor={`${updateId}-edit-type`}>
              Type
            </label>
            <select
              id={`${updateId}-edit-type`}
              value={editType}
              onChange={(e) => setEditType(e.target.value)}
            >
              <option>Short-term</option>
              <option>Long-term</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor={`${updateId}-edit-next`}>
              Next step
            </label>
            <input
              id={`${updateId}-edit-next`}
              value={editNext}
              onChange={(e) => setEditNext(e.target.value)}
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor={`${updateId}-edit-today`}>
              Today's action
            </label>
            <textarea
              id={`${updateId}-edit-today`}
              rows={2}
              value={editToday}
              onChange={(e) => setEditToday(e.target.value)}
            />
          </div>

          <div className="row-actions">
            <button type="submit" className="primary-btn">
              <Check size={15} aria-hidden="true" /> Save
            </button>
            <button type="button" className="light-btn" onClick={() => setIsEditing(false)}>
              <X size={15} aria-hidden="true" /> Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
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
        </>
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
              {onDeleteGoalUpdate && (
                <button
                  type="button"
                  className="icon-btn icon-btn--compact"
                  aria-label={`Remove progress update from ${u.date}`}
                  onClick={() => onDeleteGoalUpdate(goal.id, i)}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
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
