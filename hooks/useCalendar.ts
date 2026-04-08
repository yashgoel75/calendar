import { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import { getCalendarDays } from "../utils/dateUtils";

export function useCalendar() {
  const [currentViewDate, setCurrentViewDate] = useState(new Date());

  const days = getCalendarDays(currentViewDate);

  const nextMonth = () => setCurrentViewDate((prev) => addMonths(prev, 1));
  const prevMonth = () => setCurrentViewDate((prev) => subMonths(prev, 1));
  const resetToToday = () => setCurrentViewDate(new Date());

  return {
    currentViewDate,
    days,
    nextMonth,
    prevMonth,
    resetToToday,
  };
}
