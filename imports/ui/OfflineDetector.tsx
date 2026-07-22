import React from 'react';
import { useRef } from "react";
import { WindowApi, Window } from "./util/dialog/Window";
import { Meteor } from "meteor/meteor";

type EventName = "offline" | "online";

function monkeyPatchCallAsync(tracker: CallTracker) {
  let impl = Meteor.callAsync;
  function newImpl(this: any): typeof Meteor.callAsync {
    tracker.beginRequest();
    let promise = impl.apply(this, arguments as any);
    promise.then(() => tracker.endRequest());
    return promise as any;
  }
  Meteor.callAsync = newImpl as any;
}

/**
 * This special component monitors for when the connection with the server is lost.
 * It monkey-patches Meteor's callAsync and if it detects that no callAsync requests haven't been resolved after a certain timeout,
 * it displays a popup blocking the user interface and telling the user that they are offline.
 * 
 * Since this is a real-time data syncing application, it is really important that changes the user makes are synced to the server immediately,
 * because otherwise if the user becomes offline and someone else makes changes to the same data on the same object in the mean time,
 * their changes will be lost. 
 * 
 * This is a significant issue with long text fields,
 * because when the user makes a change to text data then the client sends the whole data over, not just the changes.
 * This is why the data in the text field has to be as up-to-date as possible.
 */
export function OfflineDetector({ children }: { children: React.ReactNode }) {
  let popupRef = useRef<WindowApi>(null);
  let trackerRef = useRef<CallTracker>();

  function onStatusChange(status: "offline" | "online") {
    if (status == "offline") {
      popupRef.current!.open();
    } else if (status == "online") {
      popupRef.current!.close();
    }
  }

  if (!trackerRef.current) {
    trackerRef.current = new CallTracker(onStatusChange);
    monkeyPatchCallAsync(trackerRef.current);
  }


  return <>
    <Window myRef={popupRef} userCloseable={false} title="Connection Lost" className='w-100'>
      <p>
        Your connection to the server has been lost.
        This means your changes will not be synced and you will not see others' changes.
        Please check your internet connection and wait until you are reconnected...
      </p>
    </Window>
    {children}
  </>
}

class CallTracker {
  /**
   * Function called when status changes between offline/online
   */
  private handler: (e: EventName) => void;
  /**
   * Timeout to show the popup after we lose connection
   */
  private timeout: number = 3000;
  /**
   * ID of the timer used to measure the timeout
   */
  private timerId?: any;
  /**
   * Number of pending requests
   */
  private nRequests: number = 0;
  /**
   * Whether we are offline i.e. we need to show the popup or not
   */
  private offline: boolean = false;

  constructor(handler: (e: EventName) => void) {
    this.handler = handler;
  }

  /**
   * Called by Meteor.callAsync
   */
  public beginRequest() {
    if (!this.timerId) {
      this.startTimer();
    }
    this.nRequests++;
  }

  /**
   * Called by Meteor.callAsync
   */
  public endRequest() {
    this.stopTimer();
    if (this.offline) {
      this.makeOnline();
    }
    this.nRequests--;
    if (this.nRequests > 0) {
      this.startTimer();
    }
  }

  private startTimer() {
    if (process.env.NODE_ENV === "development") {
      if (this.timerId) {
        throw new Error("Timer started while it it set. You need to cancel the timer first.")
      }
    }
    this.timerId = setTimeout(() => this.makeOffline(), this.timeout);
  }

  private stopTimer() {
    this.timerId && clearTimeout(this.timerId);
    this.timerId = null;
  }

  private makeOffline() {
    if (process.env.NODE_ENV === "development") {
      if (this.offline) {
        throw new Error("Must be online when making offline");
      }
    }
    this.offline = true;
    this.handler("offline");
  }

  private makeOnline() {
    if (process.env.NODE_ENV === "development") {
      if (!this.offline) {
        throw new Error("Must be offline when making online");
      }
    }
    this.offline = false;
    this.handler("online");
  }

  /**
   * Useful for debugging purposes
   */
  private printDebug() {
    let info = {
      pendingRequests: this.nRequests,
      timerId: this.timerId,
      offline: this.offline
    };
    console.log(JSON.stringify(info, null, 2));
  }
}