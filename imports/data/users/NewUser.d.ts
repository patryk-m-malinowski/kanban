import type { UserProfile } from "./UserProfile";
export interface NewUser {
  username: string;
  password: string;
  profile: UserProfile;
}