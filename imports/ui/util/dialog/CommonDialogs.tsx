import { createContext, useRef } from "react";
import React from "react";
import { PromptDlg, PromptDlgApi } from "./PromptDlg";
import { InfoRounded, QuestionMarkRounded } from "@mui/icons-material";
import { CommonDlg, CommonDlgApi } from "./CommonDialog";


interface Props {
  children: React.ReactNode;
}
export interface CommonDialogsApi {
  showConfirmation(title: string, message: string): Promise<boolean>;
  showError(title: string, message: string): Promise<void>;
  showPrompt(title: string, message: string, defaultValue?: string): Promise<string | null>;
  showInfo(title: string, message: string): Promise<void>;
}

export const CommonDialogsContext = createContext<CommonDialogsApi>(null as any);

/**
 * Wrapper component that provides a context API for showing common dialogs (confirmation, error, info, etc)
 * @param props
 * @returns 
 */
export const CommonDialogs = (props: Props) => {
  let confirmDlg = useRef<CommonDlgApi | null>(null);
  let errorDlg = useRef<CommonDlgApi | null>(null);
  let promptDlg = useRef<PromptDlgApi | null>(null);
  let infoDlg = useRef<CommonDlgApi | null>(null);

  let impl: CommonDialogsApi = {
    async showConfirmation(title: string, message: string): Promise<boolean> {
      let btn = await confirmDlg.current!.open(title, message);
      return btn === "yes";
    },
    async showError(title: string, message: string): Promise<void> {
      await errorDlg.current!.open(title, message);
    },
    async showPrompt(title: string, message: string, defaultValue?: string): Promise<string | null> {
      return await promptDlg.current!.open(title, message, defaultValue);
    },
    async showInfo(title: string, message: string): Promise<void> {
      await infoDlg.current!.open(title, message);
    }
  };
  return <div>
    <CommonDialogsContext.Provider value={impl}>
      {props.children}
      <CommonDlg buttons="yes,no" myRef={confirmDlg} Icon={QuestionMarkRounded} />
      <CommonDlg buttons="ok" myRef={errorDlg} Icon={QuestionMarkRounded} />
      <PromptDlg myRef={promptDlg} />
      <CommonDlg buttons="ok" myRef={infoDlg} Icon={InfoRounded} />
    </CommonDialogsContext.Provider>
  </div>;
}