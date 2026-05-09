import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "./DialogButtons";
import { SubmittableDlgApi, SumbittableDlg } from "./SubmittableDlg";
import { Cancel } from "@mui/icons-material";

export interface ErrorDlgApi {
  open(title: string, message: string): Promise<void>;
}


export function ErrorDlg({ myRef }: { myRef: React.MutableRefObject<ErrorDlgApi | null> }) {
  let [title, setTitle] = useState("Error");
  let [message, setMessage] = useState("Unknown error");


  let dlgRef: React.MutableRefObject<SubmittableDlgApi<void> | null> = useRef(null);

  useImperativeHandle(myRef, () => {
    return {
      async open(title: string, message: string): Promise<void> {
        setTitle(title)
        setMessage(message);
        await dlgRef.current!.open();
      }
    }
  });

  return <SumbittableDlg<void> title={title} myRef={dlgRef}>
    <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
      <div style={{ display: "flex", gap: "10px" }}>
        <Cancel style={{ fontSize: "2rem" }} />
        <p>{message}</p>
      </div>
      <DialogButtons onPress={(btn: string) => dlgRef.current!.submit()} show={["ok"]} />
    </div>
  </SumbittableDlg>;
}