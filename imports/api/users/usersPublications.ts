import { Meteor } from "meteor/meteor";
import * as PomidorUsers from '/imports/db/users/PomidorUsers';


Meteor.publish("users.allUsers", function () {
  return PomidorUsers.users.find({});
});
