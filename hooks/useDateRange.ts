import { useState } from "react";
import { isBefore, isSameDay } from "date-fns";

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export function useDateRange() {
  const [range, setRange] = useState<DateRange>({ start: null, end: null });

  const selectDate = (date: Date) => {
    setRange((prev) => {
      // If we only have start, and clicked date is after start, set as end
      if (prev.start && !prev.end && !isBefore(date, prev.start)) {
        return { start: prev.start, end: date };
      }
      
      // If we only have start, and clicked date is before start, make clicked date the new start
      if (prev.start && !prev.end && isBefore(date, prev.start)) {
        return { start: date, end: null };
      }

      // If we have both, or neither, start a new range
      return { start: date, end: null };
    });
  };

  const clearRange = () => setRange({ start: null, end: null });

  return {
    range,
    selectDate,
    clearRange
  };
}
