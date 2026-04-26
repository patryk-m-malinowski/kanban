import React from "react";
export let label: string = "";

const GroupBox = (props: { label?: string, children?: React.ReactNode }) => {
  const label = props.label || "";
  return (
    <div className="group-box">
      {label && <p className="label">{label}</p>}
      <div className="container">
        {props.children}
      </div>
    </div>
  );
};

export default GroupBox;
