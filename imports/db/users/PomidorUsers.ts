import type { Mongo } from 'meteor/mongo';
import type { PomidorUser } from "../../data/users/PomidorUser";
import { Meteor } from 'meteor/meteor';

export const pomidorUsers = Meteor.users as any as Mongo.Collection<PomidorUser>;
export const getPomidorUser: () => PomidorUser | null = Meteor.user as any;
export const getPomidorUserAsync: () => Promise<PomidorUser | null> = Meteor.userAsync as any;
