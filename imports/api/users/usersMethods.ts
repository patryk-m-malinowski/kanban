import { Accounts } from "meteor/accounts-base";
import { Meteor } from "meteor/meteor";
import { RegistrationTokensCollection } from "/imports/db/users/RegistrationTokensCollection";
import * as ConnectionUtils from "/imports/util/ConnectionUtils";
import * as PomidorUsers from '/imports/db/users/PomidorUsers';
import { mutexPerUser } from "/imports/srv/util/MutexByUser";


async function isAdmin(): Promise<boolean> {
  return !!(await PomidorUsers.userAsync())?.isAdmin;
}

Meteor.methods({
  /**
   * 
   * @param id The ID of the user we are modifying
   * @param property Name of property we are modifying
   * @param value Value of the property to set
   */
  "users.updateUser": async function (id: string, property: string, value: any): Promise<void> {
    if (property !== "isAdmin") {
      throw new Meteor.Error(403, "isAdmin is currently the only supported property name");
    }
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error(403, "not-authorized");
    }
    if (property === "isAdmin" && !(await isAdmin())) {
      throw new Meteor.Error(403, "not-authorized");
    }

    await PomidorUsers.users.updateAsync(id, { $set: { [property]: value } });
  },
  "users.setUsername": async function (id: string, username: string): Promise<{ ok?: boolean, error?: string }> {
    if (!(id === Meteor.userId() || await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }

    try {
      await Accounts.setUsername(id, username);
    } catch (e: any) {
      if (e.error === 403) {
        return { error: "This username is already taken. Please choose a different username." };
      }
      throw e;
    }
    return { ok: true };
  },

  "users.changePassword": async function (id: string, password: string): Promise<void> {
    if (!(await isAdmin())) {
      throw new Meteor.Error("not-authorized");
    }
    await Accounts.setPasswordAsync(id, password, { logout: false });
  },

  "users.registerUser": mutexPerUser(async function ({ username, password, profile }): Promise<{ userId?: string, error?: string }> {
    //first check for abuse of the registration system by checking if we have exceeded the limit of registrations per IP address
    let ipHash = ConnectionUtils.getClientIpHash(this.connection!);//!todo do this for creating users as well
    let registrationsFromIp = await PomidorUsers.users.countDocuments({ "registrationIp": ipHash });

    if (registrationsFromIp >= 20) {
      return { error: "You have reached the limit of 20 registrations from your IP address." };
    }

    let userId;
    profile ??= {};
    profile.dateJoined = new Date();

    try {
      userId = await Accounts.createUserAsync({ username, password, profile });
    } catch (e: any) {
      if (e.error === 403) {
        return { error: "An account with that username already exists. Please choose a different username." };
      }
      throw e;
    }
    await PomidorUsers.users.updateAsync(userId, { $set: { "registrationIp": ipHash } });
    return { userId };
  }),

  "users.createUser": mutexPerUser(async function ({ username, password, profile }): Promise<{ error?: string, result?: string }> {
    //!TODO make secure
    try {
      let id = await Accounts.createUserAsync({ username, password, profile });
      await PomidorUsers.users.updateAsync(id, { $set: { playgroundUser: true } });
      return { result: id };
    } catch (e: any) {
      if (e.error === 403) {
        return { error: "An account with that username already exists. Please choose a different username." };
      }
      throw e;
    }
  }),

  "users.removeUser": async function (id: string): Promise<void> {
    let user = await PomidorUsers.users.findOneAsync(id);

    if (!user) {
      throw new Error("User not found");
    }

    let admin = await isAdmin();
    //Users can remove themselves
    //Admins can remove anyone
    //Playground users can be removed by any registered user
    if (!(id === Meteor.userId() || admin || Meteor.userId() && user.playgroundUser)) {
      throw new Meteor.Error(403, "Not authorized");
    }
    await PomidorUsers.users.removeAsync(id);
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
