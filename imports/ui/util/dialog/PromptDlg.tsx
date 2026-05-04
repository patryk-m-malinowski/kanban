import { SubmittableDlgApi, SumbittableDlg } from "./SubmittableDlg";
import { DialogButtons } from "./DialogButtons";
import { useImperativeHandle, useRef, useState } from "react";
import React from "react";

export interface PromptDlgApi {
  open(title: string, message: string, defaultValue?: string): Promise<string | null>;
}

export const PromptDlg = ({ myRef }: { myRef: React.MutableRefObject<PromptDlgApi | null> }) => {
  let [title, setTitle] = useState("Prompt");
  let [message, setMessage] = useState("Enter a value:");
  let [value, setValue] = useState("");

  let dlgRef: React.MutableRefObject<SubmittableDlgApi<string> | null> = useRef(null);

  useImperativeHandle(myRef, () => {
    return {
      async open(title: string, message: string, defaultValue?: string): Promise<string | null> {
        setTitle(title);
        setMessage(message);
        setValue(defaultValue || "");
        let result = await dlgRef.current!.open();
        return result;
      }
    }
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dlgRef.current!.submit(value);
  };

  return <SumbittableDlg<string> title={title} myRef={dlgRef}>
    <form style={{ display: "flex", flexDirection: "column", gap: "5px" }} onSubmit={onSubmit}>
      <label>{message}</label>
      <input className="field" type="text" defaultValue={value} required onChange={e => setValue(e.target.value)} />
      <DialogButtons show={["ok", "cancel"]} onPress={(btn: string) => dlgRef.current!.submit(btn == "ok" ? value : null)} />
    </form>
  </SumbittableDlg>;
}