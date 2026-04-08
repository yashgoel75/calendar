"use client";
import { format } from "date-fns";
import { motion } from "framer-motion";

interface HeroSectionProps {
  currentDate: Date;
}

export function HeroSection({ currentDate }: HeroSectionProps) {
  return (
    <div className="relative w-full h-64 md:h-80 overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none shadow-sm">
      {/* Background Image */}
      <motion.div 
        key={currentDate.toISOString()}
        initial={{ scale: 1.1, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('/hero.png')` }}
      />
      
      {/* Gradient Overlay for Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 p-8 w-full flex items-end justify-between">
        <motion.div
           key={`text-${currentDate.toISOString()}`}
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="text-white/80 font-medium tracking-wider uppercase text-sm mb-1">
            Current Month
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            {format(currentDate, "MMMM")}
            <span className="text-white/60 ml-3 font-light">{format(currentDate, "yyyy")}</span>
          </h1>
        </motion.div>
      </div>
    </div>
  );
}
