"use client";
import { motion } from "framer-motion";
import { getMonthProgress, getYearProgress } from "@/utils/dateUtils";

interface ProgressIndicatorsProps {
  currentDate: Date;
}

export function ProgressIndicators({ currentDate }: ProgressIndicatorsProps) {
  const monthInfo = getMonthProgress(currentDate);
  const yearInfo = getYearProgress(currentDate);

  return (
    <div className="flex flex-col gap-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-100 dark:bg-slate-900 overflow-hidden relative glass-panel">
      
      <div>
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Month Progress</h3>
          <span className="text-xs font-medium text-slate-500">{monthInfo.passed} / {monthInfo.total} days</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-800">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${monthInfo.percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-primary-light to-primary"
          />
        </div>
        <div className="mt-1.5 text-xs text-slate-400 font-medium text-right shadow-sm">
          {monthInfo.remaining > 0 ? `${monthInfo.remaining} days left in this month` : "Month completed"}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Year Progress</h3>
          <span className="text-xs font-medium text-slate-500">{yearInfo.passed} / {yearInfo.total} days</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden dark:bg-slate-800">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${yearInfo.percentage}%` }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-accent to-blue-500"
          />
        </div>
      </div>
      
    </div>
  );
}
