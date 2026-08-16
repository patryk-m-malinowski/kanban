import React, { useImperativeHandle, useRef, useState } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { DialogButtons } from "/imports/ui/util/dialog/DialogButtons";
import { useBlockInbound } from "/imports/ui/util/useBlockInbound";
import { SubmittableDlgApi, SubmittableDlg } from "/imports/ui/util/dialog/SubmittableDlg";
import { UserField } from "./UserField";
import { TASKS_CONSTANTS } from "../../common/TasksConstants";
import { Close, Edit } from "@mui/icons-material";
import { pomidorUsers } from "/imports/db/users/PomidorUsers";
import { usePromise } from "/imports/client/util/UsePromise";
import { SelectUserDlg, SelectUserDlgApi } from "../users/SelectUserDlg";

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
  let selectUserDlg = useRef<SelectUserDlgApi | null>(null);

  let assignedToUserId = task?.assignedTo;
  let { value: assignedTo } = usePromise(assignedToUserId, async () => assignedToUserId ? pomidorUsers.findOneAsync(assignedToUserId) : null);

  return (
    <SubmittableDlg<Task> title={mode == "new" ? "New Task" : "Edit Task"} myRef={dlgRef}>
      <div className="flex flex-col gap-2.5">
        <div className="com-patrykmalinowski-pomidor-form">
          <label>
            Title:
            <input type="text" maxLength={TASKS_CONSTANTS.MAX_TITLE_LENGTH} value={title} onChange={evt => setTitle(evt.target.value)} />
          </label>
          <label>
            Extended Description (optional):
            <textarea
              className="min-h-50"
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
        {mode === "edit" && task && 
          <label className="flex gap-1">
            Created by:
            <UserField className="min-w-32" userId={task.createdBy || ""} showIcon={true} />
          </label>
        }
        <div className="flex gap-1 items-center">
          Assigned to:
          <div className="flex gap-1 items-center justify-start w-64">
            <div className="flex-1 overflow-hidden">
              {assignedTo ? <UserField userId={assignedTo._id} showIcon={true} /> : <span className="italic">Unassigned</span>}
            </div>
            <button
              type="button"
              aria-label="Select User"
              onClick={async () => {
                let userId = await selectUserDlg.current!.open();
                if (!userId) return;
                onChange?.({ assignedTo: userId });
              }}
            >
              <Edit />
            </button>
            {assignedTo && (
              <button
                type="button"
                aria-label="Unassign User"
                onClick={() => onChange?.({ assignedTo: null })}
              >
                <Close />
              </button>
            )}
          </div>
        </div>
        <DialogButtons show={mode == "new" ? ["ok", "cancel"] : ["close"]} onPress={(btn: string) => {
          if (btn == "cancel") return dlgRef.current!.submit(null);
          if (!title) {
            setError("Title is required");
            return;
          }
          dlgRef.current!.submit(task);
        }} />
      </div>
      <SelectUserDlg myRef={selectUserDlg} />
    </SubmittableDlg>
  )
}