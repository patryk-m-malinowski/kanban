import { Meteor } from "meteor/meteor";
import type { User } from "/imports/data/users/User";

Meteor.publish("users.allUsers", async function () {
  if (!this.userId) {
    return;
  }

  let user = await Meteor.users.findOneAsync(this.userId) as unknown as User;
  if (user.profile.isAdmin) {
    return Meteor.users.find({});
  } else {
    return Meteor.users.find({}, {
      fields: {
        _id: 1,
        _meta: 1,
        emails: 1,
        "profile.name": 1,
        "profile.surname": 1
      }
    })
  }
});

Meteor.publish("users.currentUser", function () {
  if (!this.userId) {
    return;
  }
  return Meteor.users.find(this.userId, {});
});
