import React from 'react';
import { TasksEditor } from '/imports/ui/tasksEditor/TasksEditor';
import { CommonDialogs } from "/imports/ui/util/dialog/CommonDialogs";
export const App = () => (
  <CommonDialogs>
    <TasksEditor />
  </CommonDialogs>
);
