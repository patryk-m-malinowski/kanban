import { createContext, useRef } from "react";
import React from "react";
import { ConfirmDlgApi, ConfirmDlg } from "./ConfirmDlg";
import { ErrorDlgApi, ErrorDlg } from "./ErrorDlg";
import { PromptDlg, PromptDlgApi } from "./PromptDlg";
import { InfoDlg, InfoDlgApi } from "./InfoDlg";


interface Props {
  children: React.ReactNode;
}
export interface CommonDialogsApi {
  showConfirmation(title: string, message: string): Promise<boolean>;
  showError(title: string, message: string): Promise<void>;
  showPrompt(title: string, message: string, defaultValue?: string): Promise<string | null>;
  showInfo(title: string, message: string): Promise<void>;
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
  let promptDlg = useRef<PromptDlgApi | null>(null);
  let infoDlg = useRef<InfoDlgApi | null>(null);

  let impl: CommonDialogsApi = {
    async showConfirmation(title: string, message: string): Promise<boolean> {
      return await confirmDlg.current!.open(title, message);
    },
    async showError(title: string, message: string): Promise<void> {
      return await errorDlg.current!.open(title, message);
    },
    async showPrompt(title: string, message: string, defaultValue?: string): Promise<string | null> {
      return await promptDlg.current!.open(title, message, defaultValue);
    },
    async showInfo(title: string, message: string): Promise<void> {
      return await infoDlg.current!.open(title, message);
    }
  };
  return <div>
    <CommonDialogsContext.Provider value={impl}>
      {props.children}
      <ConfirmDlg myRef={confirmDlg} />
      <ErrorDlg myRef={errorDlg} />
      <PromptDlg myRef={promptDlg} />
      <InfoDlg myRef={infoDlg} />
    </CommonDialogsContext.Provider>
  </div>;
}