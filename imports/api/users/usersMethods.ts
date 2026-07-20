import { Accounts } from "meteor/accounts-base";
import { Meteor } from "meteor/meteor";
import { RegistrationTokensCollection } from "/imports/db/users/RegistrationTokensCollection";
import { PomidorUser } from "../../data/users/PomidorUser";
import * as ConnectionUtils from "/imports/util/ConnectionUtils";

async function isAdmin(): Promise<boolean> {
  return !!(await Meteor.userAsync() as PomidorUser)?.isAdmin;
}

async function isUsernameTaken(username: string): Promise<boolean> {
  let count = await Meteor.users.countDocuments({ username: { $regex: `^${RegExp.escape(username)}$`, $options: "i" } });
  return (count > 0);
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
  "users.setUsername": async function (id: string, username: string): Promise<{ ok?: boolean, error?: string }> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }

    let isTaken = await isUsernameTaken(username);
    if (isTaken) {
      return { error: "This username is already taken. Please choose a different username." };
    }

    await Accounts.setUsername(id, username);
    return { ok: true };
  },

  "users.changePassword": async function (id: string, password: string): Promise<void> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Accounts.setPasswordAsync(id, password, { logout: false });
  },

  "users.registerUser": async function ({ username, password, profile }): Promise<{ userId?: string, error?: string }> {
    //first check for abuse of the registration system by checking if we have exceeded the limit of registrations per IP address
    let ipHash = ConnectionUtils.getClientIpHash(this.connection!);
    let registrationsFromIp = await Meteor.users.countDocuments({ "registrationIp": ipHash });

    if (registrationsFromIp >= 20) {
      return { error: "You have reached the limit of 20 registrations from your IP address." };
    }

    let usernameTaken = await isUsernameTaken(username);
    if (usernameTaken) {
      return {
        error: "An account with that username already exists. Please choose a different username."
      };
    }

    profile ??= {};
    profile.dateJoined = new Date();
    let userId = await Accounts.createUserAsync({ username, password, profile });
    await Meteor.users.updateAsync(userId, { $set: { "registrationIp": ipHash } });
    return { userId };
  },

  "users.createUser": async function ({ username, password, profile }): Promise<{ error?: string, result?: string }> {
    let usernameTaken = await isUsernameTaken(username);
    if (usernameTaken) {
      return { error: "An account with that username already exists. Please choose a different username." };
    }
    try {
      let id = await Accounts.createUserAsync({ username, password, profile });
      return { result: id };
    } catch (e) {
      return { error: (e as any).message };
    }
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
  },

  "users.getConnectionInfo": async function (): Promise<Object> {
    return {
      clientAddress: this.connection!.clientAddress,
      httpHeaders: this.connection!.httpHeaders,
    }
  }
});
