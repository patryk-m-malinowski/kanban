import { SubmittableDlgApi, SubmittableDlg } from "./SubmittableDlg";
import { DialogButtons } from "./DialogButtons";
import { useImperativeHandle, useRef, useState } from "react";
import React from "react";

export interface PromptDlgApi {
  open(title: string, message: string, defaultValue?: string): Promise<string | null>;
}

export const PromptDlg = ({ myRef, maxLength }: { myRef: React.MutableRefObject<PromptDlgApi | null>, maxLength?: number }) => {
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

  return <SubmittableDlg<string> title={title} myRef={dlgRef}>
    <form className="com-patrykmalinowski-pomidor-form flex flex-col gap-1.5" onSubmit={onSubmit}>
      <p className="max-w-lg">{message}</p>
      <input type="text" defaultValue={value} maxLength={maxLength} required onChange={e => setValue(e.target.value)} />
      <DialogButtons show={["ok", "cancel"]} onPress={(btn: string) => dlgRef.current!.submit(btn == "ok" ? value : null)} />
    </form>
  </SubmittableDlg>;
}