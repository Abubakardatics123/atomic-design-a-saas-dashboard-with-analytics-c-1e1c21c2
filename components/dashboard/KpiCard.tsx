"use client";

import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string;
  change: number;
  trend: "up" | "down";
  icon: React.ReactNode;
  prefix?: string;
  suffix?: string;
  description?: string;
}

export default function KpiCard({
  title,
  value,
  change,
  trend,
  icon,
  description,
}: KpiCardProps) {
  const isPositive = trend === "up";
  const changeAbs = Math.abs(change);

  return (
    <div className="relative rounded-2xl bg-slate-900/60 border border-slate-800/60 p-5 overflow-hidden group hover:border-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5">
      {/* Glassmorphism accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 via-transparent to-violet-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-indigo-600/10 blur-2xl group-hover:bg-indigo-500/15 transition-colors duration-300" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 rounded-xl bg-indigo-600/15 border border-indigo-500/20 text-indigo-400">
            {icon}
          </div>
          <div
            className={cn(
              "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold",
              isPositive
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                : "bg-rose-500/15 text-rose-400 border border-rose-500/20"
            )}
          >
            {isPositive ? (
              <ArrowUp className="w-3 h-3" />
            ) : (
              <ArrowDown className="w-3 h-3" />
            )}
            {changeAbs}%
          </div>
        </div>

        {/* Value */}
        <div className="mb-1">
          <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
        </div>

        {/* Title & description */}
        <p className="text-sm font-medium text-slate-400">{title}</p>
        {description && (
          <p className="text-xs text-slate-600 mt-0.5">{description}</p>
        )}
      </div>
    </div>
  );
}
