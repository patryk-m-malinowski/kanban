import React, { useImperativeHandle, useRef, useState } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { DialogManager } from "/imports/ui/util/dialog/DialogManager";
import { DialogButtons } from "/imports/ui/util/dialog/DialogButtons";


export function EditTaskDlg({ mode, task, myRef, onChange }: { mode?: "new" | "edit", task: Task, myRef: React.MutableRefObject<any>, onChange?: (task: Partial<Task>) => void }) {
  mode ??= "edit";
  let dlgRef: React.MutableRefObject<HTMLDialogElement> = useRef(null) as any;

  let [error, setError] = useState("");

  let [mgr] = useState(new DialogManager(dlgRef))

  useImperativeHandle(myRef, () => ({
    open: async () => {
      setError("");
      return mgr.open();
    }
  }));

  return (
    <dialog ref={dlgRef}>
      <div className="dialog-title" id="title">New Task</div>
      <div className="dialog-content">
        {task ?
          <div>
            <p>Title:</p>
            <input className="field" value={task.title} onChange={evt => onChange?.(({ title: evt.target.value }))} />
            <p>Extended Description (optional):</p>
            <textarea
              className="field"
              style={{ minHeight: "200px" }}
              value={task.description}
              onChange={evt => onChange?.(({ description: evt.target.value }))}
            />
          </div>
          : null}

        {
          error ?
            <p className="error-message">{error}</p>
            : null
        }
      </div>
      <DialogButtons show={mode == "new" ? ["ok", "cancel"] : ["close"]} onPress={(btn: string) => {
        if (btn == "cancel") return mgr.submit(null);
        if (!task.title) {
          setError("Name is required");
          return;
        }
        mgr.submit(task);
      }} />
    </dialog>
  )
}