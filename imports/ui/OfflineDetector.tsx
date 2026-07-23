import React, { useEffect } from 'react';
import { useRef } from "react";
import { WindowApi, Window } from "./util/dialog/Window";
import { useMethodCallsState } from '../client/MethodCallsState';

/**
 * A component that detects if the user is offline and shows a popup window if they are.
 * @returns 
 */
export function OfflineDetector({ children }: { children: React.ReactNode }) {
  let popupRef = useRef<WindowApi>(null);

  let { offline } = useMethodCallsState();

  useEffect(() => {
    if (offline) {
      popupRef.current?.open();
    } else {
      popupRef.current?.close();
    }
  }, [offline]);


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

