import { Meteor } from "meteor/meteor";
import { TaskCollection } from "/imports/db/tasks/TaskCollection";
import type { Task } from "/imports/data/tasks/Task";
import { setDefaultProperties } from "/imports/data/Document";


Meteor.methods({
  "tasks.addTask": async function (task: Task): Promise<void> {
    // if (!Meteor.userId()) {
    //   throw new Meteor.Error("not-authorized");
    // }
    task.status = "todo";
    // task.createdBy = Meteor.userId()!;
    setDefaultProperties(task);
    await TaskCollection.insertAsync(task);
  },
  "tasks.deleteTask": async function (taskId: string): Promise<void> {
    // if (!Meteor.userId()) {
    //   throw new Meteor.Error("not-authorized");
    // }
    await TaskCollection.removeAsync(taskId);
  },
  "tasks.updateTask": async function (taskId: string, changes: any): Promise<void> {
    // if (!Meteor.userId()) {
    //   throw new Meteor.Error("not-authorized");
    // }

    //TODO improve this
    //Ignore changes to assignedTo because they are handles by assignToUser and unassignFromUser
    if (changes.$set && Object.keys(changes.$set).find(it => it.startsWith("assignedTo"))) {
      return;
    }

    await TaskCollection.updateAsync(taskId, changes);
  },

  "tasks.assignToUser": async function (taskId: string, userId: string): Promise<void> {
    //TODO check if this functionality can be automated by ObservableSlim
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }
    await TaskCollection.updateAsync(taskId, { $addToSet: { assignedTo: userId } });
  },

  "tasks.unassignFromUser": async function (taskId: string, userId: string): Promise<void> {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }
    await TaskCollection.updateAsync(taskId, { $pull: { assignedTo: userId } });
  }
});
