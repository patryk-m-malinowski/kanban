import { Meteor } from "meteor/meteor";
import { AvailableProduceItemCollection } from "/imports/db/availableProduce/AvailableProduceItemCollection";
import type { AvailableProduceItem } from "../../data/availableProduce/AvailableProduceItem";
import { setDefaultProperties } from "/imports/data/Document";
import imagesCollection from "/imports/db/availableProduce/ImagesCollection";


Meteor.methods({
  "availableProduce.addItem": async function (item: AvailableProduceItem) {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }
    setDefaultProperties(item);
    return AvailableProduceItemCollection.insertAsync(item);
  },

  "availableProduce.deleteItem": async function (id: string): Promise<void> {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }
    let item: AvailableProduceItem | undefined = await AvailableProduceItemCollection.findOneAsync(id);
    if (!item) {
      return;
    }
    if (item.customImage) {
      await imagesCollection.removeAsync(item.customImage);
    }
    await AvailableProduceItemCollection.removeAsync(id);
  },
  "availableProduce.updateItem": async function (id: string, changes: Object): Promise<void> {
    if (!Meteor.userId()) {
      throw new Meteor.Error("not-authorized");
    }
    await AvailableProduceItemCollection.updateAsync(id, changes);
  }
});
