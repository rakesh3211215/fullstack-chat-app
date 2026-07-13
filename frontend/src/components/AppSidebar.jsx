import {
  Bell,
  MessageCircleMore,
  Moon,
  Phone,
  Settings,
  Sun,
  UserRound,
  UsersRound,
} from "lucide-react";
import Avatar from "./Avatar";

const navItems = [
  { id: "chats", label: "Chats", icon: MessageCircleMore },
  { id: "calls", label: "Calls", icon: Phone },
  { id: "stories", label: "Stories", icon: Bell },
  { id: "contacts", label: "Contacts", icon: UsersRound },
];

const AppSidebar = ({ currentUser, activeView, onViewChange, darkMode, onToggleTheme }) => (
  <aside className="app-sidebar">
    <button className="brand-mark" onClick={() => onViewChange("chats")} aria-label="IMO home">
      <span>im</span>
    </button>

    <nav className="sidebar-nav" aria-label="Main navigation">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`sidebar-nav-item ${activeView === id ? "active" : ""}`}
          onClick={() => onViewChange(id)}
          aria-label={label}
          title={label}
        >
          <Icon size={21} strokeWidth={activeView === id ? 2.5 : 2} />
          <span>{label}</span>
          {id === "chats" && <b className="nav-badge">7</b>}
        </button>
      ))}
    </nav>

    <div className="sidebar-bottom">
      <button className="sidebar-action" onClick={onToggleTheme} aria-label="Toggle theme">
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>
      <button
        className={`sidebar-action ${activeView === "settings" ? "active" : ""}`}
        onClick={() => onViewChange("settings")}
        aria-label="Settings"
      >
        <Settings size={20} />
      </button>
      <button
        className={`profile-shortcut ${activeView === "profile" ? "active" : ""}`}
        onClick={() => onViewChange("profile")}
        aria-label="Profile"
      >
        <Avatar person={currentUser} size="sm" online />
        <UserRound className="profile-shortcut-icon" size={12} />
      </button>
    </div>
  </aside>
);

export default AppSidebar;
