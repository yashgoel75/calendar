import { useState, useEffect } from "react";

export interface Note {
  id: string;
  dateStr: string; // ISO string of just the date part, e.g., '2026-04-18' or range '2026-04-18:2026-04-20'
  content: string;
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("calendar-notes");
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse notes", e);
      }
    } else {
      // Add demo data
      const demoData = [
        { id: "1", dateStr: new Date().toISOString().split("T")[0], content: "Focus on today. Everything else is noise." },
      ];
      setNotes(demoData);
      localStorage.setItem("calendar-notes", JSON.stringify(demoData));
    }
  }, []);

  const addNote = (dateStr: string, content: string) => {
    const newNote = { id: Math.random().toString(36).substr(2, 9), dateStr, content };
    const newNotes = [...notes, newNote];
    setNotes(newNotes);
    localStorage.setItem("calendar-notes", JSON.stringify(newNotes));
  };

  const removeNote = (id: string) => {
    const newNotes = notes.filter((n) => n.id !== id);
    setNotes(newNotes);
    localStorage.setItem("calendar-notes", JSON.stringify(newNotes));
  };

  return {
    notes,
    addNote,
    removeNote
  };
}
