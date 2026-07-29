import React from "react";

export const ProgressBar = ({ value, max = 100, label, showValue = true, size = "md" }) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const getColor = () => {
    if (percentage >= 90) return "bg-rose-500";
    if (percentage >= 70) return "bg-amber-500";
    if (percentage >= 40) return "bg-teal-500";
    return "bg-emerald-500";
  };

  const heightClass = size === "sm" ? "h-1.5" : size === "lg" ? "h-3.5" : "h-2.5";

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1 text-xs font-medium text-slate-700 dark:text-slate-300">
          <span>{label}</span>
          {showValue && <span className="font-bold">{percentage}%</span>}
        </div>
      )}
      <div className={`w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${heightClass} ${getColor()} transition-all duration-500 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
