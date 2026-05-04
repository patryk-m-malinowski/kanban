import { Meteor } from "meteor/meteor";

Meteor.publish("users.allUsers", async function () {
  return Meteor.users.find({});
});

Meteor.publish("users.currentUser", function () {
  if (!this.userId) {
    return;
  }
  return Meteor.users.find(this.userId, {});
});
