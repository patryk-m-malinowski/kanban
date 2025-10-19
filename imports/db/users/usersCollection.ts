import type { Mongo } from 'meteor/mongo';
import type { User } from "/imports/data/users/User";
import { Meteor } from 'meteor/meteor';
export const UsersCollection = Meteor.users as unknown as Mongo.Collection<User>;
