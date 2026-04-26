import { useImperativeHandle, useRef } from "react";
import Window, { WindowApi } from "/imports/ui/util/dialog/Window";
import { DialogButtons } from "./DialogButtons";

interface Props {
  detail: string;
  myRef: React.MutableRefObject<MeteorErrorDlgApi | null>;
}

export interface MeteorErrorDlgApi {
  open: (detail: string) => void;
}

export const MeteorErrorDlg = (props: Props) => {
  let { detail } = props;
  if (!detail) {
    detail = "Unknown error";
  }
  let dialog: React.MutableRefObject<WindowApi | null> = useRef(null);

  useImperativeHandle(props.myRef, () => ({
    open(detail: string) {
      props.detail = detail;
      dialog.current!.open();
    }
  }));

  return <Window title="Runtime Error" myRef={dialog}>
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "5px"
    }}>
      <p>
        An error has occused in the application (unhandled exception). Please
        report it to the developers:
      </p>
      <textarea style={{ minHeight: "400px" }} readOnly>{detail}</textarea>
      <DialogButtons onPress={(btn: string) => document.location.href = document.location.href} show={["ok"]} />
    </div>
  </Window>;
};
