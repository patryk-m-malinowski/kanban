import { Meteor } from "meteor/meteor";
import type { MembershipYear } from "./MembershipYear";

export type MembershipHistory = {
  [year: number]: MembershipYear;
};

export interface UserProfile extends Meteor.UserProfile {
  name: string;
  dateJoined: Date;
}
