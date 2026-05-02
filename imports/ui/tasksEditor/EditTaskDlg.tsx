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
    <SumbittableDlg<Task> title="New Task" myRef={dlgRef}>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <form className="vbox">
          <label>Title:</label>
          <input className="field" value={title} onChange={evt => setTitle(evt.target.value)} />
          <label>Extended Description (optional):</label>
          <textarea
            className="field"
            style={{ minHeight: "200px" }}
            value={description}
            onChange={evt => setDescription(evt.target.value)}
          />
          {
            error ?
              <p className="error-message">{error}</p>
              : null
          }
        </form>
        <DialogButtons show={mode == "new" ? ["ok", "cancel"] : ["close"]} onPress={(btn: string) => {
          if (btn == "cancel") return dlgRef.current!.submit(null);
          if (!title) {
            setError("Title is required");
            return;
          }
          dlgRef.current!.submit(task);
        }} />
      </div>
    </SumbittableDlg>
  )
}