import { createContext, useRef } from "react";
import React from "react";
import { ConfirmDlgApi, ConfirmDlg } from "./ConfirmDlg";
import { ErrorDlgApi, ErrorDlg } from "./ErrorDlg";

interface Props {
  children: React.ReactNode;
}
export interface CommonDialogsApi {
  showConfirmation(title: string, message: string): Promise<boolean>;
  showError(title: string, message: string): Promise<void>;
}

export const CommonDialogsContext = createContext<any>(null);

/**
 * Wrapper component that provides a context API for showing common dialogs (confirmation, error, info, etc)
 * @param props
 * @returns 
 */
export const CommonDialogs = (props: Props) => {
  let confirmDlg = useRef<ConfirmDlgApi | null>(null);
  let errorDlg = useRef<ErrorDlgApi | null>(null);
  const api: CommonDialogsApi = {
    async showConfirmation(title: string, message: string): Promise<boolean> {
      return await confirmDlg.current!.open(title, message);
    },
    async showError(title: string, message: string): Promise<void> {
      return await errorDlg.current!.open(title, message);
    }
  };
  return <div>
    <CommonDialogsContext.Provider value={api}>
      {props.children}
      <ConfirmDlg myRef={confirmDlg} />
      <ErrorDlg myRef={errorDlg} />
    </CommonDialogsContext.Provider>
  </div>;
}