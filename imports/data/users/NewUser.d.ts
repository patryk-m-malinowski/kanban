import type { UserProfile } from "./UserProfile";
export interface NewUser {
  email: string;
  password: string;
  profile: UserProfile;
}