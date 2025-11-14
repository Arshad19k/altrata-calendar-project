import React from "react";
import {
  daysOfWeek,
  getMonthName,
  getMonthMatrix,
  isSameDate,
} from "../../utils/dateUtils";
import "../../Assets/calendar.css"

function Calendar({ date }) {
  
  const month = date.getMonth();
  const year = date.getFullYear();
  const matrix = getMonthMatrix(year, month);

  return (
    <>
      <div className="calendar">
        {/* Month + Year */}
        <div className="calendar-header" data-testid="calendar-header">
          {getMonthName(month)} {year}
        </div>

        {/* Days of Week */}
        <div className="calendar-row calendar-days">
          {daysOfWeek.map((day) => (
            <div key={day} data-testid={`day-${day}`} className="calendar-cell day-name">
              {day}
            </div>
          ))}
        </div>

        {/* Dates */}
        {matrix.map((week, rowIdx) => (
          <div key={rowIdx} className="calendar-row">
            {week.map((cellDate, colIdx) => (
              <div
                key={colIdx}
                className={`calendar-cell date-cell ${
                  isSameDate(cellDate, date) ? "selected" : ""
                }`}
              >
                {cellDate ? cellDate.getDate() : ""}
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

export default Calendar;
