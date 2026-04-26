import type { MembershipYear } from "./MembershipYear";

export type MembershipHistory = {
  [year: number]: MembershipYear;
};

export interface UserProfile {
  isAdmin: boolean;
  name: string;
  dateJoined: Date;
}
