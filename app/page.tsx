"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Focus, Sun } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

import { HeroSection } from "@/components/HeroSection";
import { ProgressIndicators } from "@/components/ProgressIndicators";
import { CalendarGrid } from "@/components/CalendarGrid";
import { NotesPanel } from "@/components/NotesPanel";

import { useCalendar } from "@/hooks/useCalendar";
import { useDateRange } from "@/hooks/useDateRange";
import { useNotes } from "@/hooks/useNotes";

export default function CalendarApp() {
  const { currentViewDate, days, nextMonth, prevMonth, resetToToday } = useCalendar();
  const { range, selectDate, clearRange } = useDateRange();
  const { notes, addNote, removeNote } = useNotes();

  const [isNotesPanelOpen, setIsNotesPanelOpen] = useState(false);
  const [panelDate, setPanelDate] = useState<Date | null>(null);
  const [isFocusModeOn, setIsFocusModeOn] = useState(false);

  const handleSelectDate = (date: Date) => {
    selectDate(date);
  };

  const handleOpenNote = (date: Date) => {
    setPanelDate(date);
    setIsNotesPanelOpen(true);
  };

  const toggleFocusMode = () => setIsFocusModeOn(!isFocusModeOn);

  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-12 transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Actions Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2 dark:text-slate-100">
              Workspace
            </h1>
            <p className="text-slate-500 mt-1">Manage your time, stay focused.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleFocusMode}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm ${
                isFocusModeOn 
                  ? "bg-slate-900 text-white shadow-slate-900/20 dark:bg-slate-100 dark:text-slate-900" 
                  : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Focus size={16} />
              Focus Mode
            </button>
            <button 
              onClick={resetToToday}
              className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Today
            </button>
          </div>
        </header>

        {isFocusModeOn && (
           <motion.div 
             initial={{ opacity: 0, y: -10 }}
             animate={{ opacity: 1, y: 0 }}
             className="bg-slate-900 text-white rounded-2xl p-4 mb-6 shadow-xl flex items-center justify-center gap-3"
           >
             <Sun className="text-amber-400" size={24} />
             <span className="font-semibold racking-wide text-lg">Focus on today. Everything else is noise.</span>
           </motion.div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Main Calendar Area */}
          <div className="flex-1 w-full lg:w-2/3 flex flex-col">
            <HeroSection currentDate={currentViewDate} />
            
            {/* Calendar Controls bar */}
            <div className="flex items-center justify-between bg-white px-6 py-4 border-l border-r border-slate-100 glass-panel dark:bg-slate-900/80 dark:border-slate-800">
              <h2 className="text-xl font-bold dark:text-slate-100">{format(currentViewDate, "MMMM yyyy")}</h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={prevMonth}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors dark:hover:bg-slate-800 dark:text-slate-400"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={20} />
                </button>
                <button 
                  onClick={nextMonth}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition-colors dark:hover:bg-slate-800 dark:text-slate-400"
                  aria-label="Next month"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <CalendarGrid 
              days={days}
              range={range}
              notes={notes}
              isFocusModeOn={isFocusModeOn}
              onSelectDate={handleSelectDate}
              onOpenNote={handleOpenNote}
            />

            {range.start && (
              <div className="mt-4 flex justify-between items-center bg-white p-4 rounded-xl border border-primary/20 shadow-sm">
                <p className="text-sm font-medium text-slate-700">
                  Selected Range: <span className="text-primary">{format(range.start, "MMM d, yyyy")}</span>
                  {range.end && <span> to <span className="text-primary">{format(range.end, "MMM d, yyyy")}</span></span>}
                </p>
                <button onClick={clearRange} className="text-xs text-slate-500 hover:text-slate-700 underline">Clear</button>
              </div>
            )}
          </div>

          {/* Sidebar Area */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6">
            <ProgressIndicators currentDate={currentViewDate} />
            
            {/* Minimalist Instructions/Tip Card */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/5 p-6 rounded-2xl border border-primary/10 p-6">
              <h3 className="font-semibold text-primary-dark dark:text-primary-light mb-2 flex items-center gap-2">
                <span className="text-xl">💡</span> Quick Tips
              </h3>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2 mt-4 leading-relaxed">
                <li>• <strong>Select a range:</strong> Click any day as a start date, then click another to end the range.</li>
                <li>• <strong>Add notes:</strong> Hover over a day and click the + icon to attach a note to it.</li>
                <li>• <strong>Focus Mode:</strong> Turn off the noise and highlight only today's tasks.</li>
              </ul>
            </div>
          </div>
        </div>

        <NotesPanel 
          isOpen={isNotesPanelOpen}
          selectedDate={panelDate}
          notes={notes}
          onClose={() => setIsNotesPanelOpen(false)}
          onSaveNote={addNote}
          onDeleteNote={removeNote}
        />

      </div>
    </main>
  );
}
