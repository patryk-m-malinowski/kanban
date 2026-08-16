import { UserField } from "./UserField";
import { ArrowBack, ArrowForward, Delete, Edit } from "@mui/icons-material";
import Tippy from '@tippyjs/react';
import { Meteor } from "meteor/meteor";
import React, { useContext } from "react";
import { AccountCircle } from "@mui/icons-material";
import { EditTaskDlgContext } from "./TasksEditor";
import type { Task } from "/imports/data/tasks/Task";
import { CommonDialogsApi, CommonDialogsContext } from "/imports/ui/util/dialog/CommonDialogs";

export interface EditInfo {
  type: "delete" | "update";
  data?: Partial<Task>;
}

export function TaskBox({ task, onChange }: { task: Task, onChange: (info: EditInfo) => void }) {
  let statusOrder = ["todo", "inProgress", "done"];
  let user = Meteor.user();
  function moveTaskRight() {
    let i = statusOrder.indexOf(task.status);
    if (statusOrder[i + 1]) {
      onChange({ type: "update", data: { status: statusOrder[i + 1] as Task["status"] } });
    }
  }
  function moveTaskLeft() {
    let i = statusOrder.indexOf(task.status);
    if (statusOrder[i - 1]) {
      onChange({ type: "update", data: { status: statusOrder[i - 1] as Task["status"] } });
    }
  }


  let dialogsApi = useContext<CommonDialogsApi>(CommonDialogsContext);

  async function deleteTask() {
    let confirm = await dialogsApi.showConfirmation("Delete Task",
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
        return;
      }

      default:
        throw new Error("Unknown source id: " + source.dataset.id);
    }
    task.dateModified = new Date();
    onChange({ type: "update", data: { dateModified: task.dateModified } });
  }

  return (
    <div className="com-patrykmalinowski-pomidor-tasks-editor-task-box flex flex-col gap-2.5 p-2">
      <div className="com-patrykmalinowski-avocado-toolbar">
        <Tippy content="Move to left column">
          <button data-id="btnMoveLeft" className="text-xs" aria-label="Move to left column" onClick={onButtonClicked} disabled={!user || task.status == "todo"}>
            <ArrowBack fontSize="small" />
          </button>
        </Tippy>
        <Tippy content="Edit task">
          <button data-id="btnEdit" aria-label="Edit task" onClick={onButtonClicked} disabled={!user}><Edit fontSize="small" /></button>
        </Tippy>
        <Tippy content="Delete Task">
          <button data-id="btnDelete" aria-label="Delete Task" onClick={onButtonClicked} disabled={!user}><Delete fontSize="small" /></button>
        </Tippy>
        <Tippy content="Move to right column">
          <button data-id="btnMoveRight" aria-label="Move to right column" onClick={onButtonClicked} disabled={!user || task.status == "done"}>
            <ArrowForward fontSize="small" />
          </button>
        </Tippy>
      </div>
      <h3 className="font-bold text-xl">{task.title}</h3>
      {task.assignedTo ?
        <UserField userId={task.assignedTo} className="max-w-32"/> :
        <div className="flex gap-1 items-center"><AccountCircle /><i>Unassigned</i></div>
      }
      <p className="overflow-hidden whitespace-nowrap text-ellipsis">{task.description}</p>
    </div>
  );
}