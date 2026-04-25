
import React, { useRef } from "react";
import type { Task } from "/imports/data/tasks/Task";
import { ConfirmDlg } from "/imports/ui/util/dialog/ConfirmDlg";
import { ArrowBack, ArrowForward, Delete, Edit } from "@mui/icons-material";
import { EditTaskDlgContext } from "./TasksEditor";
import Tippy from '@tippyjs/react';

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


  async function deleteTask() {
    let confirm = await confirmDlg.current.open("Delete Task",
      "Are you sure you want to delete this task? (title: " + task.title + ")",
    );
    if (confirm) {
      onChange({ type: "delete" });
    }
  }

  let { open: editDlgOpen } = React.useContext(EditTaskDlgContext);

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
        editDlgOpen(task);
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
          <Tippy content="Move to left column">
            <button data-id="btnMoveLeft" style={{ fontSize: "12px" }} onClick={onButtonClicked} disabled={task.status == "todo"}>
              <ArrowBack fontSize="small" />
            </button>
          </Tippy>
          <Tippy content="Edit task">
            <button data-id="btnEdit" onClick={onButtonClicked}><Edit fontSize="small" /></button>
          </Tippy>
          <Tippy content="Move to right column">
            <button data-id="btnDelete" onClick={onButtonClicked}><Delete fontSize="small" /></button>
          </Tippy>
          <Tippy content="Move to right column">
            <button data-id="btnMoveRight" onClick={onButtonClicked} disabled={task.status == "done"}>
              <ArrowForward fontSize="small" />
            </button>
          </Tippy>

        </div>

      </div>
      <h3>{task.title}</h3>
      <p className="description">{task.description}</p>
      <ConfirmDlg myRef={confirmDlg} />
    </div>
  );
}