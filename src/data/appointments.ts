export const TIMES = ["9:00", "10:30", "2:00", "4:30"];

const SATURDAY = 6;
const SUNDAY = 0;

export const nextWeekday = (from: Date): Date => {
  const day = new Date(from);
  do {
    day.setDate(day.getDate() + 1);
  } while (day.getDay() === SATURDAY || day.getDay() === SUNDAY);
  return day;
};

export const formatDay = (day: Date): string =>
  day.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
