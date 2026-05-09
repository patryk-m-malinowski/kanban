import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "./DialogButtons";
import { SubmittableDlgApi, SumbittableDlg } from "./SubmittableDlg";
import { QuestionMarkRounded } from "@mui/icons-material";

export interface ConfirmDlgApi {
  open(title: string, message: string): Promise<boolean>;
}


export function ConfirmDlg({ myRef }: { myRef: React.MutableRefObject<ConfirmDlgApi | null> }) {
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

  return <SumbittableDlg<boolean> title={title} myRef={dlgRef}>
    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      <div style={{ display: "flex", gap: "10px" }}>
        <QuestionMarkRounded style={{ fontSize: "2rem", border: "2px solid black", borderRadius: "100%" }} />
        <p>{message}</p>
      </div>
      <DialogButtons onPress={(btn: string) => dlgRef.current!.submit(btn == "yes")} show={["yes", "no"]} />
    </div>
  </SumbittableDlg>;
}