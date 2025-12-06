import { Check, Close } from "@mui/icons-material";
import React from "react";

const BUTTON_INFOS = {
  ok: { label: "OK", icon: Check },
  cancel: { label: "Cancel", icon: Close },
  yes: { label: "Yes", icon: Check },
  no: { label: "No", icon: Close },
  close: { label: "Close", icon: Close },
};

const BUTTON_IDS: ButtonKind[] = Object.keys(BUTTON_INFOS) as ButtonKind[];

type ButtonKind = keyof typeof BUTTON_INFOS;

export function DialogButtons({ show, onPress }: { show?: ButtonKind[], onPress: (btn: ButtonKind) => void }) {
  if (!show) {
    show = ["ok", "cancel"];
  }
  return (
    <div className="dialog-buttons" >
      {
        BUTTON_IDS.map((btn: ButtonKind) => {
          if (!show.includes(btn)) return null;
          let buttonInfo = BUTTON_INFOS[btn];
          return (<button
            key={btn}
            className={`btn-${btn}`}
            onClick={() => onPress(btn)}
          > <buttonInfo.icon /> {buttonInfo.label} </button>)
        })
      }
    </div>
  );
}
