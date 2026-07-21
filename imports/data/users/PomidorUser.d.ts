import { Meteor } from "meteor/meteor";
import type { UserProfile } from "./UserProfile";

export interface PomidorUser extends Meteor.User {
  /**
   * @override
   * This is always defined
   */
  createdAt: Date,
  /**
   * @override
   * Override this because Pomidor users always have a username
   */
  username: string;
  isAdmin: boolean;
  lastLogin: Date;
  registrationIp: string; //Hash of the IP address of the user at the time of registration to prevent abuse of the system. GDPR-sensitive.
  profile: UserProfile;
}