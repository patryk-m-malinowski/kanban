import { Mongo } from "meteor/mongo";
import type { Task } from "/imports/data/tasks/Task";

/**
 * @type {Mongo.Collection<Ledger, Ledger>}
 */
export const TaskCollection: Mongo.Collection<Task, Task> = new Mongo.Collection("tasks.Task");
