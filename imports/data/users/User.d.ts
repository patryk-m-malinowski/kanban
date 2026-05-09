import { Meteor } from "meteor/meteor";
import type { UserProfile } from "./UserProfile";
import type { Document } from "/imports/data/Document";

export interface User extends Meteor.User {
  isAdmin: boolean;
  lastLogin: Date;
  profile: UserProfile;
}