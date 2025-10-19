import React from "react";

const BUTTON_INFOS = {
  ok: { label: "OK" },
  cancel: { label: "Cancel" },
  yes: { label: "Yes" },
  no: { label: "No" },
  close: { label: "Close" },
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
          > {buttonInfo.label} </button>)
        })
      }
    </div>
  );
}
