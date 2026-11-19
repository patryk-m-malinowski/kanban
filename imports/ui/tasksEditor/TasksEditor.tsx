import { Meteor } from "meteor/meteor";
import { useSubscribe, useTracker } from "meteor/react-meteor-data"
import React, { createContext, useContext, useRef, useState } from "react";

import { TaskCollection } from "/imports/db/tasks/TaskCollection";
import { TasksColumn } from "/imports/ui/tasksEditor/TasksColumn";
import { TaskBox, type EditInfo } from "/imports/ui/tasksEditor/TaskBox";
import { EditTaskDlg, EditTaskDlgApi } from "/imports/ui/tasksEditor/EditTaskDlg";
import SearchField from "/imports/ui/util/SearchField";

import * as Dates from "/imports/util/Dates";
import { Task } from "/imports/data/tasks/Task";
import { Add } from "@mui/icons-material";
import { MAX_TASKS_PER_USER } from "/imports/db/tasks/TaskCollection";
import { CommonDialogsContext } from "../util/dialog/CommonDialogs";

export const EditTaskDlgContext = createContext<any>(null);

export function TasksEditor() {
  let newTaskDlg: React.MutableRefObject<EditTaskDlgApi | null> = useRef(null);
  let [newTask, setNewTask] = useState({ title: "", description: "" } as Task);
  let [searchDraft, setSearchDraft] = useState("");
  let [searchQuery, setSearchQuery] = useState("");
  let getTasksLoading = useSubscribe("tasks.Task");
  let getUsersLoading = useSubscribe("users.allUsers");


  let shownTasks = useTracker(() => TaskCollection.find({
    $or: [
      { status: { $ne: "done" } }, //
      { dateModified: { $gt: Dates.addDays(new Date(), -30) } },
    ],
  }).fetch());

  let normalizedSearch = searchQuery.trim().toLowerCase();
  let filteredTasks = normalizedSearch
    ? shownTasks.filter((task) => {
      return task.title.toLowerCase().includes(normalizedSearch) || task.description.toLowerCase().includes(normalizedSearch);
    })
    : shownTasks;

  let dialogsApi = useContext(CommonDialogsContext);

  let tasksTodo = filteredTasks?.filter(task => task.status === "todo");
  let tasksInProgress = filteredTasks?.filter((it) => it.status == "inProgress");
  let tasksDone = filteredTasks?.filter((it) => it.status == "done");

  let editTaskDlg: React.MutableRefObject<EditTaskDlgApi | null> = useRef(null);
  let [taskBeingEdited, setTaskBeingEdited] = useState<Task | null>(null);

  if (taskBeingEdited) {
    taskBeingEdited = (shownTasks?.find(t => t._id === taskBeingEdited!._id) || null);
  }

  function onTaskChange(id: string, info: EditInfo) {
    if (info.type === "delete") {
      Meteor.callAsync("tasks.deleteTask", id);
      return;
    } else if (info.type === "update") {
      Meteor.callAsync("tasks.updateTask", id, { $set: info.data });
    }
  }

  if (getTasksLoading() || getUsersLoading()) {
    return <div>Loading tasks...</div>;
  }


  return (
    <div className="p-1.5">
      <div className="flex flex-col gap-1.5 h-full">
        <div className="com-patrykmalinowski-avocado-toolbar flex! items-center gap-1.5!">
          <div className="w-full max-w-sm flex-none">
            <SearchField
              placeholder="Search tasks"
              value={searchDraft}
              onChange={(event) => setSearchDraft(event.target.value)}
              onSearch={(value) => setSearchQuery(value)}
              onClear={() => {
                setSearchDraft("");
                setSearchQuery("");
              }}
            />
          </div>
          <button
            onClick={async () => {
              setNewTask({ title: "", description: "" } as Task);
              let tasksPerUser = await TaskCollection.countDocuments({ createdBy: Meteor.userId()! });
              if (tasksPerUser >= MAX_TASKS_PER_USER) {
                dialogsApi.showError("Task limit reached", "You have reached the maximum number of " + MAX_TASKS_PER_USER + " tasks per user. Please delete some tasks if you want to create new ones.");
                return;
              }
              let task = await newTaskDlg.current!.open();
              if (!task) return;
              await Meteor.callAsync("tasks.addTask", task);
            }}

            disabled={!Meteor.userId()}
          >
            <Add fontSize="small" />
            New Task
          </button>
        </div>
        <div className="flex-1 overflow-x-scroll w-full">
          <div className="h-full flex gap-2.5 justify-center min-w-fit">
            <EditTaskDlgContext.Provider value={{
              open: async (task: Task) => {
                setTaskBeingEdited(task);
                await editTaskDlg.current!.open();
                setTaskBeingEdited(null);
              }
            }}>
              <TasksColumn label="To Do" color="var(--pomidor-color-tasks-col-todo)">
                {
                  tasksTodo.map(task => (
                    <TaskBox key={task._id} task={task} onChange={(change: EditInfo) => onTaskChange(task._id, change)} />
                  ))
                }
              </TasksColumn>
              <TasksColumn label="In Progress" color="var(--pomidor-color-tasks-col-inprogress)">
                {
                  tasksInProgress.map(task => (
                    <TaskBox key={task._id} task={task} onChange={(change: EditInfo) => onTaskChange(task._id, change)} />
                  ))
                }
              </TasksColumn>
              <TasksColumn label="Done" color="var(--pomidor-color-tasks-col-done)">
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