import React, { useImperativeHandle, useRef, useState } from "react";
import Window, { WindowApi } from "/imports/ui/util/dialog/Window";
import { DialogButtons } from "./DialogButtons";

interface Props {
  detail?: string;
  myRef: React.MutableRefObject<MeteorErrorDlgApi | null>;
}

export interface MeteorErrorDlgApi {
  open: (detail: string) => void;
}

export const MeteorErrorDlg = (props: Props) => {
  let [detail, setDetail] = useState(props.detail ?? "Unknown Error");

  let dialog: React.MutableRefObject<WindowApi | null> = useRef(null);

  useImperativeHandle(props.myRef, () => ({
    open(detail: string) {
      setDetail(detail);
      dialog.current!.open();
    }
  }));

  return <Window title="Runtime Error" myRef={dialog}>
    <div className="flex flex-col gap-1.5">
      <p>
        An error has occused in the application (unhandled exception). Please
        report it to the developers, quoting the information below:
      </p>
      <textarea className="min-h-[400px]" readOnly>{detail}</textarea>
      <DialogButtons onPress={(btn: string) => document.location.href = document.location.href} show={["ok"]} />
    </div>
  </Window>;
};
