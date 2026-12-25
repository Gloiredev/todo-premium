import { useState } from "react";

import {
  CalendarDays,
  Circle,
  CheckCircle2,
  ArrowRight,
  Clock3,
} from "lucide-react";

import "./UpcomingTasks.css";

const initialTasks = [
  {
    id: 1,
    title: "Complete project documentation",
    category: "Development",
    dueDate: "Today",
    priority: "High",
    completed: false,
  },
  {
    id: 2,
    title: "Review React components",
    category: "Learning",
    dueDate: "Tomorrow",
    priority: "Medium",
    completed: false,
  },
  {
    id: 3,
    title: "Prepare weekly planning",
    category: "Personal",
    dueDate: "Dec 29",
    priority: "Low",
    completed: false,
  },
  {
    id: 4,
    title: "Organize project files",
    category: "Development",
    dueDate: "Dec 30",
    priority: "Medium",
    completed: true,
  },
];

export default function UpcomingTasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <section className="upcoming-section">

      <div className="upcoming-heading">

        <div>
          <div className="upcoming-title">
            <h2>Upcoming Tasks</h2>

            <span className="upcoming-count">
              {tasks.length - completedCount}
            </span>
          </div>

          <p>Stay on top of your next priorities.</p>
        </div>

        <button className="view-all-button">
          View all
          <ArrowRight size={15} />
        </button>

      </div>

      <div className="upcoming-list">

        {tasks.map((task) => (

          <article
            key={task.id}
            className={`upcoming-task ${
              task.completed ? "task-completed" : ""
            }`}
          >

            <button
              className="task-check-button"
              onClick={() => toggleTask(task.id)}
              aria-label={
                task.completed
                  ? "Mark task as incomplete"
                  : "Mark task as completed"
              }
            >
              {task.completed ? (
                <CheckCircle2 size={21} />
              ) : (
                <Circle size={21} />
              )}
            </button>

            <div className="upcoming-task-info">

              <h3>{task.title}</h3>

              <span>{task.category}</span>

            </div>

            <span
              className={`task-priority priority-${task.priority.toLowerCase()}`}
            >
              {task.priority}
            </span>

            <div className="task-due-date">
              <CalendarDays size={15} />
              <span>{task.dueDate}</span>
            </div>

          </article>

        ))}

      </div>

      <div className="upcoming-footer">
        <Clock3 size={15} />

        <span>
          {completedCount} of {tasks.length} tasks completed
        </span>
      </div>

    </section>
  );
}