import dayjs from "dayjs";
export let value: Date | null;
import React from "react";

export const DateViewer = (props: { value: Date | null }) => {
  let { value } = props;
  return (
    <input
      type="text"
      className="field"
      readOnly={true}
      value={value ? dayjs(value).format("DD/MM/YYYY") : ""}
    />);
}

export default DateViewer;
