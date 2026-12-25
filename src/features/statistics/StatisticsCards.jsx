import {
  ListTodo,
  CheckCircle2,
  Clock3,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

import "./StatisticsCards.css";

const statistics = [
  {
    id: 1,
    title: "Total Tasks",
    value: 24,
    description: "Tasks in your workspace",
    icon: ListTodo,
    color: "purple",
  },
  {
    id: 2,
    title: "Completed",
    value: 12,
    description: "Tasks successfully completed",
    icon: CheckCircle2,
    color: "green",
  },
  {
    id: 3,
    title: "In Progress",
    value: 8,
    description: "Tasks currently in progress",
    icon: Clock3,
    color: "blue",
  },
  {
    id: 4,
    title: "Overdue",
    value: 4,
    description: "Tasks past their deadline",
    icon: AlertCircle,
    color: "orange",
  },
];

export default function StatisticsCards() {
  return (
    <section className="statistics-section">

      <div className="statistics-heading">
        <div>
          <h2>Overview</h2>
          <p>Track your productivity at a glance.</p>
        </div>

        <span className="statistics-period">
          <TrendingUp size={15} />
          Your activity
        </span>
      </div>

      <div className="statistics-grid">

        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className={`stat-card stat-${stat.color}`}
              key={stat.id}
            >

              <div className="stat-card-top">

                <div className="stat-icon">
                  <Icon size={21} />
                </div>

                <span className="stat-indicator">
                  <span />
                  Overview
                </span>

              </div>

              <div className="stat-card-content">

                <p>{stat.title}</p>

                <h3>{stat.value}</h3>

                <span>{stat.description}</span>

              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
}