import React, { useImperativeHandle, useRef, useState } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { DialogButtons } from "/imports/ui/util/dialog/DialogButtons";
import { useBlockInbound } from "/imports/ui/util/useBlockInbound";
import { SubmittableDlgApi, SumbittableDlg } from "/imports/ui/util/dialog/SubmittableDlg";
import { UserField } from "./UserField";
import { TASKS_CONSTANTS } from "/imports/common/Tasks";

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


  let [title, setTitle] = useBlockInbound(task?.title || "", (value: string) => onChange?.(({ title: value })));
  let [description, setDescription] = useBlockInbound(task?.description || "", (value: string) => onChange?.(({ description: value })));

  return (
    <SumbittableDlg<Task> title={mode == "new" ? "New Task" : "Edit Task"} myRef={dlgRef}>
      <div className="flex flex-col gap-2.5">
        <div className="com-patrykmalinowski-pomidor-form">
          <label>
            Title:
            <input type="text" className="field" maxLength={TASKS_CONSTANTS.MAX_TITLE_LENGTH} value={title} onChange={evt => setTitle(evt.target.value)} />
          </label>
          <label>
            Extended Description (optional):
            <textarea
              className="field min-h-50"
              value={description}
              maxLength={TASKS_CONSTANTS.MAX_DESCRIPTION_LENGTH}
              onChange={evt => setDescription(evt.target.value)}
            />
          </label>
          {
            error ?
              <p className="com-patrykmalinowski-avocado-error-message">{error}</p>
              : null
          }
        </div>
        {mode === "edit" && task && <label className="flex gap-1">Created by:
          <UserField userId={task.createdBy || ""} showIcon={false} />
        </label>}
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