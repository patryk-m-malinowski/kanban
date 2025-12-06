import React, { useImperativeHandle, useRef, useState } from "react";
import { DialogManager } from "./DialogManager";
import { DialogButtons } from "./DialogButtons";

export function ConfirmDlg({ myRef }: { myRef: React.MutableRefObject<any> }) {
  let [title, setTitle] = useState("Confirm");
  let [message, setMessage] = useState("Are you sure?");


  let dlgRef: React.MutableRefObject<HTMLDialogElement> = useRef(null) as any;
  let [mgr]: [DialogManager<boolean>] = useState(new DialogManager(dlgRef as any)) as any;

  useImperativeHandle(myRef, () => {
    return {
      open(title: string, message: string): Promise<boolean> {
        setTitle(title)
        setMessage(message);
        return mgr.open();
      }
    }
  });


  return (
    <dialog style={{ maxWidth: "500px" }} ref={dlgRef}>
      <div className="dialog-title"><p id="title">{title}</p></div>
      <div className="dialog-content" style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
        <p>{message}</p>
        <DialogButtons onPress={(btn: string) => mgr.submit(btn == "yes")} show={["yes", "no"]} />
      </div>
    </dialog>
  );
}