import React from 'react';
import { useRef, createContext, useState, useContext } from "react";
import { Meteor } from "meteor/meteor";
import { CallTracker } from './MethodCallsTracker';

interface State {
  offline: boolean,
  pendingCalls: boolean
}

interface MethodCallsMonitorProps {
  offlineTimeout: number,
  children: React.ReactNode
}

let MethodCallsContext = createContext<State>(null as any);

/**
 *
 * This special component monitors for when the connection with the Meteor server is lost.
 * It gets told when requests start and finish, and if it detects that no requests have finished after a certain timeout, it considers the connection lost.
 * It monkey-patches Meteor's callAsync and if it detects that no callAsync requests haven't been resolved after a certain timeout,
 * Components rendered inside this component can use the hook useMethodCallsState to get the current state of the connection with the server.
 * This is useful for things like a saving indicator, or a popup that tells the user that they are offline.
 * 
 * Since this is a real-time data syncing application, it is really important that changes the user makes are synced to the server immediately,
 * because otherwise if the user becomes offline and someone else makes changes to the same data on the same object in the mean time,
 * their changes will be lost. 
 * 
 * This is a significant issue with long text fields,
 * because when the user makes a change to text data then the client sends the whole data over, not just the changes.
 * This is why the data in the text field has to be as up-to-date as possible.
 */
export function MethodCallsMonitor({ offlineTimeout, children }: MethodCallsMonitorProps) {
  let trackerRef = useRef<CallTracker>();
  let [state, setState] = useState({ offline: false, pendingCalls: false });

  function onStatusChange(change: Partial<State>) {
    setState(state => ({ ...state, ...change }));
  }

  if (!trackerRef.current) {
    trackerRef.current = new CallTracker(offlineTimeout, onStatusChange);
    monkeyPatchCallAsync(trackerRef.current);
  }
  return (
    <MethodCallsContext.Provider value={state}>
      {children}
    </MethodCallsContext.Provider>
  );
}

/**
 * Custom hook which returns the current state of the connection with the server.
 */
export function useMethodCallsState(): State {
  return useContext(MethodCallsContext);
}

function monkeyPatchCallAsync(tracker: CallTracker) {
  let impl = Meteor.callAsync;
  function newImpl(this: any): typeof Meteor.callAsync {
    tracker.beginRequest();
    let promise = impl.apply(this, arguments as any);
    promise.finally(() => tracker.endRequest());
    return promise as any;
  }
  Meteor.callAsync = newImpl as any;
}

