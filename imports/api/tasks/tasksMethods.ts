import { Meteor } from "meteor/meteor";
import { MAX_TASKS_PER_USER, TaskCollection } from "/imports/db/tasks/TaskCollection";
import type { Task } from "/imports/data/tasks/Task";
import { setDefaultProperties } from "/imports/data/Document";
import { mutexPerUser } from "/imports/srv/util/MutexByUser";


Meteor.methods({
  "tasks.addTask": mutexPerUser(async function (task: Task): Promise<void> {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }

    let tasksFromUser = await TaskCollection.countDocuments({ createdBy: Meteor.userId()! });

    if (tasksFromUser >= MAX_TASKS_PER_USER) {
      throw new Meteor.Error("task-limit-reached", "You have reached the limit of " + MAX_TASKS_PER_USER + " tasks created from your account.");
    }

    task.status = "todo";
    task.createdBy = Meteor.userId()!;
    setDefaultProperties(task);
    await TaskCollection.insertAsync(task);
  }),
  "tasks.deleteTask": async function (taskId: string): Promise<void> {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }
    await TaskCollection.removeAsync(taskId);
  },
  "tasks.updateTask": async function (taskId: string, changes: any): Promise<void> {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }

    //TODO improve this
    //Ignore changes to assignedTo because they are handles by assignToUser and unassignFromUser
    if (changes.$set && Object.keys(changes.$set).find(it => it.startsWith("assignedTo"))) {
      return;
    }

    await TaskCollection.updateAsync(taskId, changes);
  },

  "tasks.assignToUser": async function (taskId: string, userId: string): Promise<void> {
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
