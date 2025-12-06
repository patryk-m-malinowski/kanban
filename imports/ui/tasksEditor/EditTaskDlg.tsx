import React, { useImperativeHandle, useRef, useState } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { DialogManager } from "/imports/ui/util/dialog/DialogManager";
import { DialogButtons } from "/imports/ui/util/dialog/DialogButtons";
import { useBlockInbound } from "/imports/ui/util/dialog/useBlockInbound";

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


  let [title, setTitle] = useBlockInbound(task.title, (value) => onChange?.(({ title: value })));
  let [description, setDescription] = useBlockInbound(task.description, (value) => onChange?.(({ description: value })));

  return (
    <dialog ref={dlgRef}>
      <div className="dialog-title"><p id="title">New Task</p></div>
      <div className="dialog-content">
        {task ?
          <div>
            <p>Title:</p>
            <input className="field" value={title} onChange={evt => setTitle(evt.target.value)} />
            <p>Extended Description (optional):</p>
            <textarea
              className="field"
              style={{ minHeight: "200px" }}
              value={description}
              onChange={evt => setDescription(evt.target.value)}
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