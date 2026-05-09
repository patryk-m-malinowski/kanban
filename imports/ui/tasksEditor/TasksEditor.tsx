import { Meteor } from "meteor/meteor";
import { useSubscribe, useTracker } from "meteor/react-meteor-data"
import React, { createContext, useRef, useState } from "react";

import { TaskCollection } from "/imports/db/tasks/TaskCollection";
import { TasksColumn } from "/imports/ui/tasksEditor/TasksColumn";
import { TaskBox, type EditInfo } from "/imports/ui/tasksEditor/TaskBox";
import { EditTaskDlg, EditTaskDlgApi } from "/imports/ui/tasksEditor/EditTaskDlg";

import * as Dates from "/imports/util/Dates";
import { Task } from "/imports/data/tasks/Task";
import { Add } from "@mui/icons-material";

export const EditTaskDlgContext = createContext<any>(null);

export function TasksEditor() {
  let newTaskDlg: React.MutableRefObject<any> = useRef(null) as any;
  let [newTask, setNewTask] = useState({ title: "", description: "" } as Task);
  let isLoading = useSubscribe("tasks.Task");


  let shownTasks = useTracker(() => TaskCollection.find({
    $or: [
      { status: { $ne: "done" } }, //
      { dateModified: { $gt: Dates.addDays(new Date(), -30) } },
    ],
  }).fetch());

  function onTaskChange(id: string, info: EditInfo) {
    if (info.type === "delete") {
      Meteor.callAsync("tasks.deleteTask", id);
      return;
    } else if (info.type === "update") {
      Meteor.callAsync("tasks.updateTask", id, { $set: info.data });
    }
  }


  let tasksTodo = shownTasks?.filter(task => task.status === "todo");
  let tasksInProgress = shownTasks?.filter((it) => it.status == "inProgress");
  let tasksDone = shownTasks?.filter((it) => it.status == "done");

  let editTaskDlg: React.MutableRefObject<EditTaskDlgApi | null> = useRef(null);
  let [taskBeingEdited, setTaskBeingEdited] = useState<Task | null>(null);

  if (taskBeingEdited) {
    taskBeingEdited = (shownTasks?.find(t => t._id === taskBeingEdited!._id) || null);
  }

  if (isLoading()) {
    return <div className="loading">Loading tasks...</div>;
  }


  return (
    <div className="box" style={{ padding: "5px" }}>
      <div className="tasks-editor" style={{ display: "flex", flexDirection: "column", gap: "5px", height: "100%" }}>
        <div className="toolbar" style={{ flex: 0 }}>
          <button
            onClick={async () => {
              setNewTask({ title: "", description: "" } as Task);
              let task = await newTaskDlg.current.open();
              if (!task) return;
              await Meteor.callAsync("tasks.addTask", task);
            }}

            disabled={!Meteor.userId()}
          >
            <Add fontSize="small" />
            New Task
          </button>
        </div>
        <div style={{
          flex: 1, overflowX: "scroll", width: "100%"
        }}>
          <div className="columns" style={{
            height: "100%",
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            minWidth: "fit-content",
          }}>
            <EditTaskDlgContext.Provider value={{
              open: async (task: Task) => {
                setTaskBeingEdited(task);
                await editTaskDlg.current!.open();
                setTaskBeingEdited(null);
              }
            }}>
              <TasksColumn label="To Do" color="#fbd2d2">
                {
                  tasksTodo.map(task => (
                    <TaskBox key={task._id} task={task} onChange={(change: EditInfo) => onTaskChange(task._id, change)} />
                  ))
                }
              </TasksColumn>
              <TasksColumn label="In Progress" color="#F9F4B5">
                {
                  tasksInProgress.map(task => (
                    <TaskBox key={task._id} task={task} onChange={(change: EditInfo) => onTaskChange(task._id, change)} />
                  ))
                }
              </TasksColumn>
              <TasksColumn label="Done" color="#bcecbc">
                {

                  tasksDone.map(task => (
                    <TaskBox key={task._id} task={task} onChange={(change: EditInfo) => onTaskChange(task._id, change)} />
                  ))
                }
              </TasksColumn>
            </EditTaskDlgContext.Provider>
          </div>
        </div>
        <EditTaskDlg mode="edit" myRef={editTaskDlg} task={taskBeingEdited} onChange={data => onTaskChange(taskBeingEdited!._id, { type: "update", data })} />
        <EditTaskDlg mode="new" myRef={newTaskDlg} task={newTask} onChange={(change: Partial<Task>) => setNewTask(task => ({ ...task, ...change }))} />
      </div>
    </div>);
}