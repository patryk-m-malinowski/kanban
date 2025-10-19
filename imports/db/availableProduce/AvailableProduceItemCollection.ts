import { Mongo } from "meteor/mongo";
import { Meteor } from "meteor/meteor";
import type { AvailableProduceItem } from "/imports/data/availableProduce/AvailableProduceItem";

export const AvailableProduceItemCollection: Mongo.Collection<AvailableProduceItem, AvailableProduceItem> = new Mongo.Collection("availableProduce.AvailableProduceItem");
