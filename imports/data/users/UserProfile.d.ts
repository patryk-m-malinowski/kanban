import type { MembershipYear } from "./MembershipYear";

export type MembershipHistory = {
  [year: number]: MembershipYear;
};

export interface UserProfile {
  isAdmin: boolean;
  name: string;
  surname: string;
  dateJoined: Date;
  address: string;
  phone: string;
  carReg: string;
  isResident: boolean;
  membershipHistory: MembershipHistory;
}
