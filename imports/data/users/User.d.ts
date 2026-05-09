import { Meteor } from "meteor/meteor";
import type { UserProfile } from "./UserProfile";
import type { Document } from "/imports/data/Document";

export interface User extends Meteor.User {
  isAdmin: boolean;
  lastLogin: Date;
  registrationIp: string; //Hash of the IP address of the user at the time of registration to prevent abuse of the system. GDPR-sensitive.
  profile: UserProfile;
}