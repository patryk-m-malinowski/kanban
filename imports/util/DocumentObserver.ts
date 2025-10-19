import type { Mongo } from "meteor/mongo";
import * as ObservableSlim from "observable-slim";
import * as bson from "bson";
import { Meteor } from "meteor/meteor";

export function observe<T extends bson.Document>(doc: T, updateMethod: string): T {
  let proxy = ObservableSlim.create(doc, true, (changes: any[]) => {
    let now = Date.now();

    for (let change of changes) {
      Meteor.call(updateMethod, doc._id, {
        $set: {
          [change.currentPath]: change.newValue as any,
          ["_meta.lastModified." + change.currentPath]: { user: Meteor.userId(), time: now }
        },
      } as any);
    }
  });
  return proxy as unknown as T;

}