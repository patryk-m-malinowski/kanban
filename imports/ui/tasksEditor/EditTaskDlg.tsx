import React, { useImperativeHandle, useRef, useState } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { DialogButtons } from "/imports/ui/util/dialog/DialogButtons";
import { useBlockInbound } from "/imports/ui/util/dialog/useBlockInbound";
import { SubmittableDlgApi, SumbittableDlg } from "/imports/ui/util/dialog/SubmittableDlg";

export interface EditTaskDlgApi {
  open(): Promise<Task | null>;
}

export function EditTaskDlg({ mode, task, myRef, onChange }: { mode?: "new" | "edit", task: Task | null, myRef: React.MutableRefObject<EditTaskDlgApi | null>, onChange?: (task: Partial<Task>) => void }) {
  mode ??= "edit";

  let [error, setError] = useState("");

  let dlgRef: React.MutableRefObject<SubmittableDlgApi<Task> | null> = useRef(null);
  useImperativeHandle(myRef, () => ({
    open: async () => {
      setError("");
      return dlgRef.current!.open();
    }
  }));


  let [title, setTitle] = useBlockInbound(task?.title || "", (value) => onChange?.(({ title: value })));
  let [description, setDescription] = useBlockInbound(task?.description || "", (value) => onChange?.(({ description: value })));

  return (
    <SumbittableDlg<Task> myRef={dlgRef}>
      <div className="dialog-title"><p id="title">New Task</p></div>
      <div className="dialog-content">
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
        {
          error ?
            <p className="error-message">{error}</p>
            : null
        }
      </div>
      <DialogButtons show={mode == "new" ? ["ok", "cancel"] : ["close"]} onPress={(btn: string) => {
        if (btn == "cancel") return dlgRef.current!.submit(null);
        if (!title) {
          setError("Name is required");
          return;
        }
        dlgRef.current!.submit(task);
      }} />
    </SumbittableDlg>
  )
}