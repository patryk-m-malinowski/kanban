import { Meteor } from "meteor/meteor";
import { AvailableProduceItemCollection } from "/imports/db/availableProduce/AvailableProduceItemCollection";

Meteor.publish("availableProduce.AvailableProduceItem", function () {
  return AvailableProduceItemCollection.find({});
});