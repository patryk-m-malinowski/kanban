import '/imports/api/tasks/tasksPublications';
import '/imports/api/tasks/tasksMethods';
import '/imports/api/users/usersPublications';
import '/imports/api/users/usersMethods';
import * as Dates from '/imports/util/Dates';
import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';
import { PomidorUser } from '../imports/data/users/PomidorUser';

async function cleanupOldUsers() {
  let cutoffDate = Dates.addDays(new Date(), -7);
  await Meteor.users.removeAsync({ "isAdmin": false, "lastLogin": { $lt: cutoffDate } });
  setTimeout(cleanupOldUsers, 60 * 1000); // run every minute
}

cleanupOldUsers();

Accounts.onLogin((info: { user: PomidorUser }) => {
  Meteor.users.updateAsync(info.user._id, { $set: { "lastLogin": new Date() } });
});