import { writable, type Writable } from "svelte/store";
import type { User } from "/imports/data/users/User";

/**
 * The user this is currently logged in
 */
export const currentUser: Writable<User | null> = writable(null);