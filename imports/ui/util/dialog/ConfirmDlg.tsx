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
    <div className="flex flex-col gap-1.5">
      <div className="flex gap-2.5">
        <QuestionMarkRounded className="text-2xl border-2 rounded-full" />
        <p>{message}</p>
      </div>
      <DialogButtons onPress={(btn: string) => dlgRef.current!.submit(btn == "yes")} show={["yes", "no"]} />
    </div>
  </SumbittableDlg>;
}