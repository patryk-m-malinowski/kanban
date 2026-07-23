import { Meteor } from "meteor/meteor";

/**
 * Takes a callback and returns a function which calls the callback in a mutex per user basis
 * i.e. at most one call per user can be in progress at a time.
 */
export function mutexPerUser<Args extends any[], ThisType, ReturnType>(
  fn: (this: ThisType, ...args: Args) => Promise<ReturnType>
) {
  type Queue = {
    promise: Promise<void>;
    size: number;
  };

  let queues: Record<string, Queue> = {};

  return function (this: ThisType, ...args: Args): Promise<ReturnType> {
    const userId = Meteor.userId();

    if (!userId) {
      throw new Meteor.Error("not-authorized");
    }

    let queue =
      queues[userId] ??
      (queues[userId] = {
        promise: Promise.resolve(),
        size: 0,
      });

    queue.size++;

    const task = queue.promise.then(() => fn.apply(this, args));

    queue.promise = task
      .catch(() => { })
      .then(() => {
        queue.size--;

        if (queue.size === 0) {
          delete queues[userId];
        }
      });

    return task;
  };
}