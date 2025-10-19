
import React, { useRef } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { ConfirmDlg } from "/imports/ui/util/dialog/ConfirmDlg";
import { EditTaskDlg } from "./EditTaskDlg";

export interface EditInfo {
  type: "delete" | "update";
  data?: Partial<Task>;
}

export function TaskBox({ task, onChange }: { task: Task, onChange: (info: EditInfo) => void }) {
  let statusOrder = ["todo", "inProgress", "done"];
  function moveTaskRight() {
    let i = statusOrder.indexOf(task.status);
    if (statusOrder[i + 1]) {
      onChange({ type: "update", data: { status: statusOrder[i + 1] as any } });
    }
  }
  function moveTaskLeft() {
    let i = statusOrder.indexOf(task.status);
    if (statusOrder[i - 1]) {
      onChange({ type: "update", data: { status: statusOrder[i - 1] as any } });
    }
  }

  let confirmDlg: React.MutableRefObject<any> = useRef(null);//todo: fix type
  let editDlg: React.MutableRefObject<any> = useRef(null);//todo: fix type


  async function deleteTask() {
    let confirm = await confirmDlg.current.open("Delete Task",
      "Are you sure you want to delete this task? (title: " + task.title + ")",
    );
    if (confirm) {
      onChange({ type: "delete" });
    }
  }

  function onButtonClicked(evt: any) {
    let source = evt.currentTarget;
    switch (source.dataset.id) {
      case "btnMoveLeft":
        moveTaskLeft();
        break;
      case "btnDelete":
        deleteTask();
        break;
      case "btnMoveRight":
        moveTaskRight();
        break;
      case "btnEdit": {
        editDlg.current.open(task);
        break;
      }

      default:
        throw new Error("Unknown source id: " + source.id);
    }
    task.dateModified = new Date();
    onChange({ type: "update", data: { dateModified: task.dateModified } });
  }

  return (
    <div className="task-box">
      <div className="top-bar">
        <div className="toolbar buttons">
          <button data-id="btnMoveLeft" onClick={onButtonClicked}
          >&lt;-</button>
          <button data-id="btnEdit" onClick={onButtonClicked}>E</button>
          <button data-id="btnDelete" onClick={onButtonClicked}>D</button>
          <button data-id="btnMoveRight" onClick={onButtonClicked}
          >-&gt;</button>
        </div>

      </div>
      <h3>{task.title}</h3>
      <p className="description">{task.description}</p>
      <ConfirmDlg myRef={confirmDlg} />
      <EditTaskDlg myRef={editDlg} task={task} onChange={data => onChange({ type: "update", data })} />
    </div>
  );
}

{/* <style>
  
  .buttons {
    display: flex;
  justify-content: center;
  gap: 1px;
  }
  .description {
    max - height: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
   */}
