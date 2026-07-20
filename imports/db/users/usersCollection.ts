import type { Mongo } from 'meteor/mongo';
import type { PomidorUser } from "../../data/users/PomidorUser";
import { Meteor } from 'meteor/meteor';
export const UsersCollection = Meteor.users as unknown as Mongo.Collection<PomidorUser>;
