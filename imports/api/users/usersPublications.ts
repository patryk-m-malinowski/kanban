import { Meteor } from "meteor/meteor";

Meteor.publish("users.allUsers", function () {
  return Meteor.users.find({}, { fields: { isAdmin: 1, username: 1, createdAt: 1, profile: 1 } });
});
