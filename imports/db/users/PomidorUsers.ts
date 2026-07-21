import type { Mongo } from 'meteor/mongo';
import type { PomidorUser } from "../../data/users/PomidorUser";
import { Meteor } from 'meteor/meteor';

export const users = Meteor.users as any as Mongo.Collection<PomidorUser>;
export const user: () => PomidorUser | null = Meteor.user as any;
export const userAsync: () => Promise<PomidorUser | null> = Meteor.userAsync as any;
