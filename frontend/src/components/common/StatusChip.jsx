import React from "react";

export const StatusChip = ({ status, variant, size = "md" }) => {
  const getStyle = () => {
    const s = (status || variant || "").toUpperCase();
    if (["CRITICAL", "FULL", "BREAKDOWN", "REJECTED"].includes(s)) {
      return "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-400 dark:border-rose-800";
    }
    if (["HIGH", "MODERATE", "NEAR FULL", "PENDING", "UNDER_REVIEW", "UNDER REVIEW", "WARNING"].includes(s)) {
      return "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800";
    }
    if (["NORMAL", "ACTIVE", "READY", "VERIFIED", "RESOLVED", "COLLECTING", "AVAILABLE"].includes(s)) {
      return "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800";
    }
    if (["OFFLINE", "MAINTENANCE"].includes(s)) {
      return "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";
    }
    return "bg-teal-100 text-teal-800 border-teal-200 dark:bg-teal-950/50 dark:text-teal-400 dark:border-teal-800";
  };

  const sizeClasses = size === "sm" ? "px-2 py-0.5 text-xs" : "px-2.5 py-1 text-xs font-semibold";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${sizeClasses} ${getStyle()}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75"></span>
      {status || variant}
    </span>
  );
};

export default StatusChip;
