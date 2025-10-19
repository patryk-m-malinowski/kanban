import { Accounts } from "meteor/accounts-base";
import { Meteor } from "meteor/meteor";
import { RegistrationTokensCollection } from "/imports/db/users/RegistrationTokensCollection";
import * as Dates from "/imports/util/Dates";
import type { UserProfile } from "/imports/data/users/UserProfile";

function isAdmin(): boolean {
  return (Meteor.user()?.profile as UserProfile)?.isAdmin;
}

Meteor.methods({
  //@ts-ignore
  "users.updateUser": async function (id: string, changes: any): Promise<void> {
    if (!(id === Meteor.userId() || isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }

    if (changes.$set) {
      //ensure that only admins can modify membership history
      //(anything less specific than a boolean for a specific month is allowed)
      //because the editor needs to initialize the membership years
      let key = Object.keys(changes.$set)[0];
      if (key.match(/^profile\.membershipHistory\.\d{4}\./g) && !isAdmin()) {
        throw new Meteor.Error("not-authorized");
      }

      //only administrators can change isAdmin
      if (key === "profile.isAdmin" && !isAdmin()) {
        throw new Meteor.Error("not-authorized");
      }
    }

    await Meteor.users.updateAsync(id, changes);
  },

  "users.changePassword": async function (id: string, password: string): Promise<void> {
    if (!(id === Meteor.userId() || isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Accounts.setPasswordAsync(id, password, { logout: false });
  },

  "users.registerUser": async function ({ email, password, profile, token }): Promise<string | null> {
    let tokenData = await RegistrationTokensCollection.findOneAsync(token);
    if (!tokenData) {
      return "Registration token not found";
    }
    profile.dateJoined = new Date();
    profile.isAdmin = !!tokenData.profile.isAdmin;
    await Accounts.createUserAsync({ email, password, profile });
    RegistrationTokensCollection.remove(token);
    return null;
  },

  "users.createUser": async function ({ email, password, profile }): Promise<{ error: string | null, result: string | null }> {
    if (!isAdmin()) {
      throw new Meteor.Error("not-authorized");
    }
    try {
      let id = await Accounts.createUserAsync({ email, password, profile });
      return { result: id, error: null };
    } catch (e) {
      return { error: (e as any).message, result: null };
    }
  },

  "users.createRegistrationToken": async function (profile: UserProfile): Promise<string> {
    if (!isAdmin()) {
      throw new Meteor.Error("not-authorized");
    }
    let id = RegistrationTokensCollection.insert({ expiryDate: Dates.addHours(new Date(), 24), profile });
    return id;
  },

  "users.removeUser": async function (id: string): Promise<void> {
    if (!(id === Meteor.userId() || isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Meteor.users.removeAsync(id);
  },

  "users.impersonate": async function (id: string): Promise<string> {
    if (!isAdmin()) {
      throw new Meteor.Error("not-authorized");
    }
    this.setUserId(id);
    return id;
  },

  "users.isRegistrationTokenValid": async function (token: string): Promise<boolean> {
    const found = await RegistrationTokensCollection.findOneAsync(token);
    return found;
  }
});
