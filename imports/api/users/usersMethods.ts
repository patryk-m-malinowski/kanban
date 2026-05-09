import { Accounts } from "meteor/accounts-base";
import { Meteor } from "meteor/meteor";
import { RegistrationTokensCollection } from "/imports/db/users/RegistrationTokensCollection";
import * as Dates from "/imports/util/Dates";
import type { UserProfile } from "/imports/data/users/UserProfile";
import { User } from "/imports/data/users/User";

async function isAdmin(): Promise<boolean> {
  return !!(await Meteor.userAsync() as User)?.isAdmin;
}

Meteor.methods({
  /**
   * 
   * @param id The ID of the user we are modifying
   * @param property Name of property we are modifying
   * @param value Value of the property to set
   */
  "users.updateUser": async function (id: string, property: string, value: any): Promise<void> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    if (property === "isAdmin" && !(await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Meteor.users.updateAsync(id, { $set: { [property]: value } });
  },
  "users.setUsername": async function (id: string, username: string): Promise<void> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Accounts.setUsername(id, username);
  },

  "users.changePassword": async function (id: string, password: string): Promise<void> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Accounts.setPasswordAsync(id, password, { logout: false });
  },

  "users.registerUser": async function ({ username, password, profile }): Promise<string | null> {
    profile ??= {};
    profile.dateJoined = new Date();
    let userId = await Accounts.createUserAsync({ username, password, profile });
    return userId;
  },

  "users.createUser": async function ({ username, password, profile }): Promise<{ error: string | null, result: string | null }> {
    try {
      let id = await Accounts.createUserAsync({ username, password, profile });
      return { result: id, error: null };
    } catch (e) {
      return { error: (e as any).message, result: null };
    }
  },

  "users.createRegistrationToken": async function (profile: UserProfile): Promise<string> {
    if (!(await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    let id = RegistrationTokensCollection.insert({ expiryDate: Dates.addHours(new Date(), 24), profile });
    return id;
  },

  "users.removeUser": async function (id: string): Promise<void> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Meteor.users.removeAsync(id);
  },

  "users.impersonate": async function (id: string): Promise<string> {
    if (!(await isAdmin())) {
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
