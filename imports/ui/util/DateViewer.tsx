import dayjs from "dayjs";
export let value: Date | null;

export const DateViewer = (props: { value: Date | null }) => {
  let { value } = props;
  return (
    <input
      className="field"
      readOnly={true}
      value={value ? dayjs(value).format("DD/MM/YYYY") : ""}
    />);
}

export default DateViewer;
