import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  format,
  getDaysInMonth,
  getDaysInYear,
  differenceInDays,
  startOfYear,
  endOfYear,
} from "date-fns";

export interface CalendarDayInfo {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  formattedText: string;
}

export function getCalendarDays(currentDate: Date): CalendarDayInfo[] {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  
  // We want the calendar to start on Monday (1) or Sunday (0)? Let's use Sunday start by default
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  return days.map((date) => ({
    date,
    isCurrentMonth: isSameMonth(date, monthStart),
    isToday: isToday(date),
    formattedText: format(date, "d"),
  }));
}

export function getMonthProgress(date: Date) {
  const start = startOfMonth(date);
  const totalDays = getDaysInMonth(date);
  const passed = date.getMonth() === new Date().getMonth() && date.getFullYear() === new Date().getFullYear() 
      ? new Date().getDate() 
      : (date < new Date() ? totalDays : 0);
  
  return {
    passed,
    total: totalDays,
    percentage: Math.round((passed / totalDays) * 100),
    remaining: totalDays - passed
  };
}

export function getYearProgress(date: Date) {
  const totalDays = getDaysInYear(date);
  const passed = differenceInDays(new Date(), startOfYear(date)) + 1; // including today
  
  // If we are showing a past/future year and looking at it, maybe just show the true current year progress 
  // Let's just calculate based on current date since year progress is objective
  const isCurrentYear = date.getFullYear() === new Date().getFullYear();
  const actualPassed = isCurrentYear ? passed : (date.getFullYear() < new Date().getFullYear() ? totalDays : 0);

  return {
    passed: actualPassed,
    total: totalDays,
    percentage: Math.round((actualPassed / totalDays) * 100),
  };
}
