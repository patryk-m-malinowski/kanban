import React, { useImperativeHandle, useRef, useState } from "react";
import Window, { WindowApi } from "/imports/ui/util/dialog/Window";
import { DialogButtons } from "./DialogButtons";
import { Cancel } from "@mui/icons-material";
import { pomidorSettings } from "/imports/common/PomidorSettings";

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
      <div className="flex gap-2">
        <Cancel />
        <p>
          We're sorry, but an unrecoverable error has occurred in the application, causing it to crash.
          If the problem persists, please report it to the developer (<a className="select-text" href={`mailto:${pomidorSettings.public.developer.email}`}>{pomidorSettings.public.developer.email}</a>),
          quoting the information below:
        </p>
      </div>
      <textarea className="min-h-100" readOnly>{detail}</textarea>
      <DialogButtons onPress={(btn: string) => document.location.href = document.location.href} show={["ok"]} />
    </div>
  </Window>;
};
