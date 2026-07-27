import React, { useImperativeHandle, useRef, useState } from "react";
import { ButtonKind, DialogButtons } from "./DialogButtons";
import { SubmittableDlgApi, SubmittableDlg } from "./SubmittableDlg";

export interface CommonDlgApi {
  /**
   * Opens the dialog on the screen with the given title and message.
   * @param title Title to show
   * @param message Message to show
   */
  open(title: string, message: string): Promise<ButtonKind | null>;
}

interface CommonDlgProps {
  myRef: React.MutableRefObject<CommonDlgApi | null>;
  /**
   * The buttons to show
   */
  buttons: ButtonKind[] | string;
  /**
   * Icon to display
   */
  Icon: React.ElementType;
}

/**
 * A generic dialog used for the common dialogs (confirmation, error, info, etc).
 * Shows an icon and a message, and buttons for the user to press.
 */
export function CommonDlg({ myRef, buttons, Icon }: CommonDlgProps) {
  let [title, setTitle] = useState("");
  let [message, setMessage] = useState("");


  let dlgRef: React.MutableRefObject<SubmittableDlgApi<ButtonKind> | null> = useRef(null);

  useImperativeHandle(myRef, () => {
    return {
      async open(title: string, message: string): Promise<ButtonKind | null> {
        setTitle(title)
        setMessage(message);
        let result = await dlgRef.current!.open();
        return result;
      }
    }
  });

  return <SubmittableDlg<ButtonKind> title={title} myRef={dlgRef}>
    <div className="flex flex-col gap-1.5">
      <div className="flex gap-2.5">
        <Icon className="text-2xl border-2 rounded-full" />
        <p className="max-w-lg">{message}</p>
      </div>
      <DialogButtons onPress={(btn: string) => dlgRef.current!.submit(btn)} show={buttons} />
    </div>
  </SubmittableDlg>;
}