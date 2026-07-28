import dayjs from "dayjs";

export const formatDate = (date: Date, time: boolean = false) => dayjs(date).format("DD MMM YYYY" + (time ? " HH:mm:ss" : ""));
export default { formatDate };