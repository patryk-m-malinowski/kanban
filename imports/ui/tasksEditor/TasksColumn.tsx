import React from "react";

export function TasksColumn({ label, color, children }: { label: string, color: string, children: React.ReactNode }) {
  return (
    <div className="tasks-column" style={{ backgroundColor: color }}>
      <div className="display-mobile">
        <div className="label-container">
          <p className="label">{label}</p>
        </div>
      </div>
      <div className="display-desktop">
        <div className="label-container">
          <p className="label">{label}</p>
        </div>
      </div>
      <div className="container">
        {children}
      </div>
    </div>
  );
}