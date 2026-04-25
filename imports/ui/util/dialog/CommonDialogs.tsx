import { createContext, useRef } from "react";
import React from "react";
import { ConfirmDlgApi, ConfirmDlg } from "./ConfirmDlg";

interface Props {
  children: React.ReactNode;
}
export interface CommonDialogsApi {
  showConfirmation(title: string, message: string): Promise<boolean>;
}

export const CommonDialogsContext = createContext<any>(null);

/**
 * Wrapper component that provides a context API for showing common dialogs (confirmation, error, info, etc)
 * Note: currently, only confirmation dialog is supported, but more can be added in the future
 * @param props
 * @returns 
 */
export const CommonDialogs = (props: Props) => {
  let confirmDlg = useRef<ConfirmDlgApi | null>(null);
  const api: CommonDialogsApi = {
    async showConfirmation(title: string, message: string): Promise<boolean> {
      return await confirmDlg.current!.open(title, message);
    }
  };
  return <>
    <CommonDialogsContext.Provider value={api}>
      {props.children}
      <ConfirmDlg myRef={confirmDlg} />
    </CommonDialogsContext.Provider>
  </>;
}