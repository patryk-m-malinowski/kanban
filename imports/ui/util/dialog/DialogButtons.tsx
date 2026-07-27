import { Check, Close } from "@mui/icons-material";
import React from "react";

interface ButtonInfo {
  label: string;
  icon: React.ElementType;
  submit?: boolean;
}

const BUTTON_INFOS: Record<string, ButtonInfo> = {
  ok: { label: "OK", submit: true, icon: Check },
  cancel: { label: "Cancel", icon: Close },
  yes: { label: "Yes", submit: true, icon: Check },
  no: { label: "No", icon: Close },
  close: { label: "Close", icon: Close },
};

const BUTTON_IDS: ButtonKind[] = Object.keys(BUTTON_INFOS) as ButtonKind[];

export type ButtonKind = keyof typeof BUTTON_INFOS;

interface DialogButtonsProps {
  show?: ButtonKind[] | string;
  onPress?: (btn: ButtonKind) => void;
  onCancel?: () => void;
}

export function DialogButtons({ show, onPress, onCancel }: DialogButtonsProps) {
  if (!show) {
    show = ["ok", "cancel"];
  }
  if (typeof show === "string") {
    show = show.split(",").map(s => s.trim()) as ButtonKind[];
  }
  return (
    <div className="com-patrykmalinowski-pomidor-dialog-buttons" >
      {
        BUTTON_IDS.map((btn: ButtonKind) => {
          if (!show.includes(btn)) return null;
          let buttonInfo = BUTTON_INFOS[btn];
          return (<button
            type={buttonInfo.submit ? "submit" : "button"}
            key={btn}
            onClick={() => {
              onPress?.(btn);
              if (btn === "cancel") {
                onCancel?.();
              }
            }}
          > <buttonInfo.icon /> {buttonInfo.label} </button>)
        })
      }
    </div>
  );
}
