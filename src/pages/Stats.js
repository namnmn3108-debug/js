import React from "react";
import { useTodos } from "../contexts/TodoContext";
import "./Stats.css";

const Stats = () => {
  const { getStats } = useTodos();
  const { total, completed, incomplete } = getStats();

  // Calculate completion percentage
  const completionPercentage =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-page">
      <h2 className="page-title">Task Statistics</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Tasks</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{completed}</div>
          <div className="stat-label">Completed</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{incomplete}</div>
          <div className="stat-label">Incomplete</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{completionPercentage}%</div>
          <div className="stat-label">Completion Rate</div>
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-label">
          <span>Progress</span>
          <span>{completionPercentage}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
