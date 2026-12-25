import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  CheckCircle2,
  Tags,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Zap,
  Plus,
} from "lucide-react";

import "./Sidebar.css";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Tasks", icon: ListTodo },
  { label: "Upcoming", icon: CalendarDays },
  { label: "Completed", icon: CheckCircle2 },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* LOGO */}
      <div className="sidebar-header">

        <div className="brand">
          <div className="brand-icon">
            <Zap size={22} fill="currentColor" />
          </div>

          {!collapsed && (
            <span className="brand-name">
              TODO<span>PREMIUM</span>
            </span>
          )}
        </div>

        <button
          className="collapse-button"
          onClick={onToggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed
            ? <PanelLeftOpen size={19} />
            : <PanelLeftClose size={19} />
          }
        </button>

      </div>

      {/* CREATE BUTTON */}
      <button className="create-task-button">
        <Plus size={19} />

        {!collapsed && <span>New Task</span>}
      </button>

      {/* NAVIGATION */}
      <nav className="sidebar-navigation">

        {!collapsed && (
          <p className="navigation-label">WORKSPACE</p>
        )}

        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`nav-item ${index === 0 ? "active" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} />

              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}

        {!collapsed && (
          <p className="navigation-label categories-label">
            ORGANIZATION
          </p>
        )}

        <button
          className="nav-item"
          title={collapsed ? "Categories" : undefined}
        >
          <Tags size={20} />

          {!collapsed && <span>Categories</span>}
        </button>

      </nav>

      {/* BOTTOM SECTION */}
      <div className="sidebar-bottom">

        <button
          className="nav-item"
          title={collapsed ? "Settings" : undefined}
        >
          <Settings size={20} />

          {!collapsed && <span>Settings</span>}
        </button>

        <div className="profile-section">

          <div className="profile-avatar">G</div>

          {!collapsed && (
            <div className="profile-info">
              <span className="profile-name">GloireDev</span>
              <span className="profile-role">Personal Workspace</span>
            </div>
          )}

        </div>

      </div>

    </aside>
  );
}