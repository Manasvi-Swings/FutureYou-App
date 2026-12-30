import {
  CalendarDays,
  Home,
  Mail,
  Moon,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Target
} from "lucide-react";

const NAV_ICONS = {
  Today: Home,
  "My Habits": CalendarDays,
  "Future Goals": Target,
  "What If?": SlidersHorizontal,
  "Future Letter": Mail
};

export function Sidebar({
  navItems,
  page,
  onNavigate,
  isNight,
  onToggleTheme,
  footerSlot
}) {
  return (
    <aside className="sidebar" aria-label="Workspace">
      <div className="brand-row">
        <p className="brand"><span>fy.</span> future you</p>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-pressed={isNight}
          aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
          title={isNight ? "Day mode" : "Night mode"}
        >
          {isNight ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          <span className="theme-toggle-label">{isNight ? "Day" : "Night"}</span>
        </button>
      </div>

      <div>
        <p className="nav-caption" id="nav-label">Your workspace</p>
        <nav aria-labelledby="nav-label">
          {navItems.map((item) => {
            const Icon = NAV_ICONS[item.name] || Home;
            const isActive = page === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => onNavigate(item.name)}
                className={`nav-item ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon size={18} aria-hidden="true" /> {item.name}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        {footerSlot}
        <div className="sidebar-quote">
          <Sparkles size={18} aria-hidden="true" />
          <p>Build a life that feels like your own.</p>
        </div>

        <div className="profile-row">
          <div className="profile-avatar" aria-hidden="true">Y</div>
          <div>
            <strong>Your space</strong>
            <small>One day at a time</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
