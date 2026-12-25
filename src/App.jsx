import { useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import StatisticsCards from "./features/statistics/StatisticsCards";
import UpcomingTasks from "./features/tasks/UpcomingTasks";

import "./App.css";

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <div className="app-container">

      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />

      <main className="main-content">

        <Header
          title="Dashboard"
          description="Manage your productivity and stay focused."
          searchValue={search}
          onSearchChange={setSearch}
        />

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
          <StatisticsCards />
          <UpcomingTasks />
        </section>

      </main>

    </div>
  );
}

export default App;