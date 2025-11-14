export const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export const getMonthName = (monthIndex) =>
  new Date(2000, monthIndex, 1).toLocaleString("default", { month: "long" });

// Returns a matrix of dates for the month, aligned to the correct weekdays
export const getMonthMatrix = (year, month) => {
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const matrix = [];
  let week = new Array(7).fill(null);

  let dayCounter = 1;

  // First week
  for (let i = firstDay; i < 7; i++) {
    week[i] = new Date(year, month, dayCounter++);
  }
  matrix.push(week);

  // Remaining weeks
  while (dayCounter <= totalDays) {
    let row = [];
    for (let i = 0; i < 7; i++) {
      row.push(
        dayCounter <= totalDays ? new Date(year, month, dayCounter++) : null
      );
    }
    matrix.push(row);
  }

  return matrix;
};

export const isSameDate = (d1, d2) => {
  if (!d1 || !d2) return false;
  return (
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear()
  );
};

export const dateFromYMD = (year, month, day) => {
  return new Date(year, month - 1, day); // convert 1–12 → 0–11
};