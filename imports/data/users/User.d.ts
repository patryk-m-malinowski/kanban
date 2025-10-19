import type { UserProfile } from "./UserProfile";
import type { Document } from "/imports/data/Document";

export interface User extends Document {
  emails: { address: string }[];
  profile: UserProfile;
}