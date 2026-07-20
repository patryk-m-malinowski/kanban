import React from "react";

export function CheckBox(props: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  let { label, ...rest } = props;
  return <label className="flex-row gap-1" style={{
    flexDirection: "row" // can't do this with tailwind because my styles trump tailwind
  }}>
    <input type="checkbox" {...rest} />
    {label}
  </label>;
}