import { Mongo } from "meteor/mongo";

export const RegistrationTokensCollection: Mongo.Collection<any, any> = new Mongo.Collection("users.registrationTokens");//TODO types
