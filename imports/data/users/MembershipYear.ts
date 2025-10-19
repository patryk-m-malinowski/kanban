export const MONTH_IDS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
] as const;
export type MembershipYear = {
  jan: boolean;
  feb: boolean;
  mar: boolean;
  apr: boolean;
  may: boolean;
  jun: boolean;
  jul: boolean;
  aug: boolean;
  sep: boolean;
  oct: boolean;
  nov: boolean;
  dec: boolean;
};

export const MONTHS = {
  jan: { short: "Jan", long: "January" },
  feb: { short: "Feb", long: "February" },
  mar: { short: "Mar", long: "March" },
  apr: { short: "Apr", long: "April" },
  may: { short: "May", long: "May" },
  jun: { short: "Jun", long: "June" },
  jul: { short: "Jul", long: "July" },
  aug: { short: "Aug", long: "August" },
  sep: { short: "Sep", long: "September" },
  oct: { short: "Oct", long: "October" },
  nov: { short: "Nov", long: "November" },
  dec: { short: "Dec", long: "December" },
} as const;
