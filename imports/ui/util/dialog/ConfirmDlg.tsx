import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "./DialogButtons";
import { SubmittableDlgApi, SumbittableDlg } from "./SubmittableDlg";

export interface ConfirmDlgApi {
  open(title: string, message: string): Promise<boolean>;
}


export function ConfirmDlg({ myRef }: { myRef: React.MutableRefObject<ConfirmDlgApi> }) {
  let [title, setTitle] = useState("Confirm");
  let [message, setMessage] = useState("Are you sure?");


  let dlgRef: React.MutableRefObject<SubmittableDlgApi<boolean> | null> = useRef(null);

  useImperativeHandle(myRef, () => {
    return {
      async open(title: string, message: string): Promise<boolean> {
        setTitle(title)
        setMessage(message);
        let result = await dlgRef.current!.open();
        return result || false;
      }
    }
  });

  return <SumbittableDlg<boolean> myRef={dlgRef}>
    <div className="dialog-title"><p id="title">{title}</p></div>
    <div className="dialog-content" style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      <p>{message}</p>
      <DialogButtons onPress={(btn: string) => dlgRef.current!.submit(btn == "yes")} show={["yes", "no"]} />
    </div>
  </SumbittableDlg>;
}