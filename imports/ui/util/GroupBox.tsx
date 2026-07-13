import React from "react";
export let label: string = "";

const GroupBox = (props: { label?: string, children?: React.ReactNode }) => {
  const label = props.label || "";
  return (
    <div className="com-patrykmalinowski-avocado-group-box">
      {label && <p className="com-patrykmalinowski-avocado-group-box__label">{label}</p>}
      <div className="com-patrykmalinowski-avocado-group-box__container">
        {props.children}
      </div>
    </div>
  );
};

export default GroupBox;
