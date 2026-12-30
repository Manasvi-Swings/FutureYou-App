import { formatLongDate } from "../utils/date.js";

export function Topbar({ today }) {
  return (
    <header className="topbar">
      <div>
        <div className="overline">Personal growth, your way</div>
        <p>{formatLongDate(today)}</p>
      </div>
    </header>
  );
}
