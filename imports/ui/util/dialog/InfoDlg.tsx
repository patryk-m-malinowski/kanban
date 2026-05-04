import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogButtons } from "./DialogButtons";
import { SubmittableDlgApi, SumbittableDlg } from "./SubmittableDlg";

export interface InfoDlgApi {
  open(title: string, message: string): Promise<void>;
}


export function InfoDlg({ myRef }: { myRef: React.MutableRefObject<InfoDlgApi | null> }) {
  let [title, setTitle] = useState("Info");
  let [message, setMessage] = useState("");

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
      <p>{message}</p>
      <DialogButtons onPress={(btn: string) => dlgRef.current!.submit()} show={["ok"]} />
    </div>
  </SumbittableDlg>;
}