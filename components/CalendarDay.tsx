"use client";
import { format, isSameDay, isWithinInterval } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CalendarDayInfo } from "@/utils/dateUtils";

interface CalendarDayProps {
  dayInfo: CalendarDayInfo;
  isSelectedStart: boolean;
  isSelectedEnd: boolean;
  isWithinSelection: boolean;
  hasNote: boolean;
  isFocusModeOn: boolean;
  onSelect: (date: Date) => void;
  onOpenNote: (date: Date) => void;
}

export function CalendarDay({
  dayInfo,
  isSelectedStart,
  isSelectedEnd,
  isWithinSelection,
  hasNote,
  isFocusModeOn,
  onSelect,
  onOpenNote
}: CalendarDayProps) {
  const { date, isCurrentMonth, isToday, formattedText } = dayInfo;

  // Determine dim state for Focus Mode
  const isDimmedFocus = isFocusModeOn && !isToday;

  return (
    <div
      onClick={() => onSelect(date)}
      className={cn(
        "relative group flex flex-col justify-between h-24 md:h-32 p-2 pt-3 border border-slate-100/50 bg-white/50 cursor-pointer transition-all duration-300 dark:bg-slate-900/50 dark:border-slate-800/50",
        // Base hover
        "hover:bg-slate-50 dark:hover:bg-slate-800",
        // Current month vs outside month
        !isCurrentMonth && "text-slate-400 bg-slate-50/30 dark:bg-slate-900/20",
        isCurrentMonth && "text-slate-700 dark:text-slate-200",
        // Focus mode handling
        isDimmedFocus && "focus-mode-dim hover:opacity-100 grayscale-0",
        // Selection backgrounds
        isWithinSelection && "bg-primary-light/10 dark:bg-primary-light/20",
        (isSelectedStart || isSelectedEnd) && "bg-primary/10 dark:bg-primary/30"
      )}
    >
      <div className="flex justify-between items-start">
        <span 
          className={cn(
            "text-base font-semibold w-8 h-8 flex items-center justify-center rounded-full z-10",
            isToday && "bg-accent text-white shadow-md shadow-accent/30",
            (isSelectedStart || isSelectedEnd) && !isToday && "bg-primary text-white shadow-md shadow-primary/30"
          )}
        >
          {formattedText}
        </span>
        
        {/* Note Indicator button */}
        {hasNote && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onOpenNote(date);
            }}
            className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm z-20 hover:scale-125 transition-transform"
            aria-label={`View notes for ${format(date, 'MMM d')}`}
            title="View note"
          />
        )}
        {!hasNote && (
           <button 
             onClick={(e) => {
               e.stopPropagation();
               onOpenNote(date);
             }}
             className="w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 hover:bg-slate-200 transition-all z-20 flex items-center justify-center dark:hover:bg-slate-700"
             title="Add note"
           >
             <span className="text-slate-400 text-lg leading-none">+</span>
           </button>
        )}
      </div>

      {/* Tooltip / Details available for desktop hover */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="hidden md:flex absolute bottom-2 left-2 right-2 text-[10px] text-slate-400 pointer-events-none"
      >
         {isToday ? "Today" : ""}
      </motion.div>
    </div>
  );
}
