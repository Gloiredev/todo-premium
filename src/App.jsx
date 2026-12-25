import { useState } from "react";
import Sidebar from "./components/layout/Sidebar";
import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="app-container">

      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />

      <main className="main-content">

        <header className="top-header">
          <div>
            <p className="welcome-label">WELCOME BACK</p>
            <h1>Dashboard</h1>
          </div>

          <div className="header-date">
            Your productivity space ✨
          </div>
        </header>

        <section className="dashboard-content">

          <div className="welcome-card">
            <div>
              <span className="welcome-badge">
                YOUR WORKSPACE
              </span>

              <h2>Make today count.</h2>

              <p>
                Organize your thoughts, manage your tasks
                and accomplish more.
              </p>
            </div>
          </div>

        </section>

      </main>

    </div>
  );
}

export default App;