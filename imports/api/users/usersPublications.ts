import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";

Meteor.publish("users.allUsers", async function () {
  if (!this.userId) {
    return;
  }

  return Meteor.users.find({});
});

Meteor.publish("users.currentUser", function () {
  if (!this.userId) {
    return;
  }
  return Meteor.users.find(this.userId, {});
});
