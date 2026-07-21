import { Meteor } from "meteor/meteor";
import * as PomidorUsers from '/imports/db/users/PomidorUsers';


Meteor.publish("users.allUsers", function () {
  return PomidorUsers.users.find({}, { fields: { isAdmin: 1, username: 1, createdAt: 1, profile: 1 } });
});
