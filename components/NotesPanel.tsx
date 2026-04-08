"use client";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Note } from "@/hooks/useNotes";

interface NotesPanelProps {
  isOpen: boolean;
  selectedDate: Date | null;
  notes: Note[];
  onClose: () => void;
  onSaveNote: (dateStr: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export function NotesPanel({
  isOpen,
  selectedDate,
  notes,
  onClose,
  onSaveNote,
  onDeleteNote
}: NotesPanelProps) {
  const [content, setContent] = useState("");

  const dateStr = selectedDate ? selectedDate.toISOString().split("T")[0] : null;

  // Find existing note for this exact day
  const existingNote = dateStr ? notes.find((n) => n.dateStr === dateStr) : null;

  useEffect(() => {
    if (existingNote) {
      setContent(existingNote.content);
    } else {
      setContent("");
    }
  }, [existingNote, selectedDate]);

  const handleSave = () => {
    if (!dateStr) return;
    if (content.trim() === "") {
      if (existingNote) onDeleteNote(existingNote.id);
    } else {
      if (existingNote) onDeleteNote(existingNote.id);
      onSaveNote(dateStr, content);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && selectedDate && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full md:w-96 max-w-sm bg-white shadow-2xl z-50 flex flex-col pt-6 glass-panel dark:bg-slate-900 dark:border-l dark:border-slate-800"
          >
            <div className="flex justify-between items-center px-6 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold dark:text-slate-100">Notes</h2>
                <div className="text-sm text-slate-500 font-medium">
                  {format(selectedDate, "EEEE, MMMM d, yyyy")}
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What's happening on this day?"
                className="flex-1 w-full bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-4 resize-none transition-all focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-inner"
              />
            </div>

            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <button
                onClick={handleSave}
                className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-3 px-6 rounded-xl transition-colors shadow-md shadow-primary/30"
              >
                {existingNote ? "Update Note" : "Save Note"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
