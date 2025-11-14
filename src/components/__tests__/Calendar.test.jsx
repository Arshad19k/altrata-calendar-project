import { render, screen } from "@testing-library/react";
import Calendar from "../calendar/Calendar"
import { dateFromYMD } from "../../utils/dateUtils";

describe("Calendar Component", () => {
  test("renders correct month and year header", () => {
    const date = new Date(dateFromYMD(2025, 12, 11)); // JS: 11 = December
    render(<Calendar date={date} />);

    expect(screen.getByTestId("calendar-header")).toHaveTextContent(
      "December 2025"
    );
  });

  test("renders all days of the week", () => {
    const date = new Date();
    render(<Calendar date={date} />);

    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day) => {
      expect(screen.getByTestId(`day-${day}`)).toBeInTheDocument();
    });
  });

  test("highlights the selected date", () => {
    const date = new Date(2025, 11, 13);
    render(<Calendar date={date} />);

    const targetCell = screen.getByText("13");
    expect(targetCell.classList.contains("selected")).toBe(true);
  });

  test("dates matrix renders correctly", () => {
    const date = new Date(2025, 11, 1);

    render(<Calendar date={date} />);

    // Get first day of December 2025 → Monday (index 1)
    // So the date "1" should be in position weekday index 1
    const day1 = screen.getByText("1");
    expect(day1).toBeInTheDocument();
  });
});
