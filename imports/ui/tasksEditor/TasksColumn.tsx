import React from "react";

export function TasksColumn({ label, color, children }: { label: string, color: string, children: React.ReactNode }) {
  return (
    <div className="com-patrykmalinowski-pomidor-tasks-editor-tasks-column w-75 flex flex-col gap-1 rounded-sm p-2" style={{ backgroundColor: color }}>
      <div className="display-mobile">
        <div className="flex justify-between items-center">
          <p className="com-patrykmalinowski-pomidor-tasks-editor-tasks-column__label">{label}</p>
        </div>
      </div>
      <div className="display-desktop">
        <div className="flex justify-between items-center">
          <p className="com-patrykmalinowski-pomidor-tasks-editor-tasks-column__label">{label}</p>
        </div>
      </div>
      <div className="flex flex-col gap-1 overflow-y-scroll">
        {children}
      </div>
    </div>
  );
}