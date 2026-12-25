import { useState } from "react";

import {
  Search,
  Bell,
  ChevronDown,
  CheckCheck,
  X,
} from "lucide-react";

import "./Header.css";

export default function Header({
  title = "Dashboard",
  description = "Manage your productivity and stay focused.",
  searchValue = "",
  onSearchChange = () => {},
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="dashboard-header">

      {/* PAGE IDENTITY */}
      <div className="header-heading">
        <div className="header-breadcrumb">
          <span>Workspace</span>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{title}</span>
        </div>

        <h1>{title}</h1>

        <p>{description}</p>
      </div>

      {/* HEADER ACTIONS */}
      <div className="header-actions">

        {/* SEARCH */}
        <div className="header-search">
          <Search size={19} />

          <input
            type="search"
            placeholder="Search anything..."
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search tasks"
          />

          <span className="search-shortcut">/</span>
        </div>

        {/* NOTIFICATIONS */}
        <div className="notification-wrapper">

          <button
            className={`notification-button ${
              notificationsOpen ? "notification-active" : ""
            }`}
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            aria-label="Toggle notifications"
            aria-expanded={notificationsOpen}
          >
            <Bell size={20} />
            <span className="notification-indicator" />
          </button>

          {notificationsOpen && (
            <div className="notification-panel">

              <div className="notification-panel-header">
                <div>
                  <h3>Notifications</h3>
                  <p>Stay updated with your workspace.</p>
                </div>

                <button
                  onClick={() => setNotificationsOpen(false)}
                  aria-label="Close notifications"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="notification-empty">
                <div className="notification-empty-icon">
                  <CheckCheck size={25} />
                </div>

                <h4>You're all caught up!</h4>

                <p>
                  No new notifications at the moment.
                </p>
              </div>

            </div>
          )}

        </div>

        {/* PROFILE */}
        <button className="header-profile">

          <div className="header-avatar">
            G
          </div>

          <div className="header-user-info">
            <span className="header-user-name">
              GloireDev
            </span>

            <span className="header-user-role">
              Personal Account
            </span>
          </div>

          <ChevronDown size={16} className="profile-chevron" />

        </button>

      </div>

    </header>
  );
}