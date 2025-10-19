
import { Meteor } from "meteor/meteor";
//@ts-ignore
import { FilesCollection } from 'meteor/ostrio:files';
import path from 'path';

let uploadsDir = Meteor.settings.dataDir ? path.join(Meteor.settings.dataDir, 'uploads') : null;

export let imagesCollection: FilesCollection = new FilesCollection({
  storagePath: path.join(uploadsDir ?? "", "availableproduce"),
  collectionName: 'availableProduce.images',
  onBeforeUpload() {
    return !!this.userId;
  },
  onBeforeRemove() {
    return !!this.userId;
  }
});

export default imagesCollection;

if (Meteor.isServer) {
  Meteor.publish('availableProduce.images.all', function () {
    return imagesCollection.find().cursor;
  });
}

function subscribe() {
  if (Meteor.isServer) return null;
  return Meteor.subscribe('availableProduce.images.all');
}

export const imagesSubscription = subscribe();
