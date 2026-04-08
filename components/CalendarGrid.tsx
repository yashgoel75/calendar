"use client";
import { isSameDay, isBefore, isAfter } from "date-fns";
import { CalendarDayInfo } from "@/utils/dateUtils";
import { CalendarDay } from "./CalendarDay";
import { Note } from "@/hooks/useNotes";
import { DateRange } from "@/hooks/useDateRange";

interface CalendarGridProps {
  days: CalendarDayInfo[];
  range: DateRange;
  notes: Note[];
  isFocusModeOn: boolean;
  onSelectDate: (date: Date) => void;
  onOpenNote: (date: Date) => void;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function CalendarGrid({
  days,
  range,
  notes,
  isFocusModeOn,
  onSelectDate,
  onOpenNote
}: CalendarGridProps) {
  
  const isWithinSelection = (date: Date) => {
    if (!range.start || !range.end) return false;
    return isAfter(date, range.start) && isBefore(date, range.end);
  };

  const hasNoteForDate = (date: Date) => {
    // Just simple date string match for single day notes right now
    const dateStr = date.toISOString().split("T")[0];
    return notes.some(note => note.dateStr === dateStr);
  };

  return (
    <div className="bg-white rounded-b-3xl md:rounded-bl-none md:rounded-r-3xl shadow-sm border border-slate-100 overflow-hidden glass-panel dark:bg-slate-900 dark:border-slate-800">
      <div className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
        {WEEKDAYS.map((day) => (
          <div key={day} className="py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7">
        {days.map((dayInfo, idx) => {
          const isSelectedStart = range.start ? isSameDay(dayInfo.date, range.start) : false;
          const isSelectedEnd = range.end ? isSameDay(dayInfo.date, range.end) : false;
          
          return (
            <CalendarDay
              key={dayInfo.date.toISOString()}
              dayInfo={dayInfo}
              isSelectedStart={isSelectedStart}
              isSelectedEnd={isSelectedEnd}
              isWithinSelection={isWithinSelection(dayInfo.date)}
              hasNote={hasNoteForDate(dayInfo.date)}
              isFocusModeOn={isFocusModeOn}
              onSelect={onSelectDate}
              onOpenNote={onOpenNote}
            />
          );
        })}
      </div>
    </div>
  );
}
