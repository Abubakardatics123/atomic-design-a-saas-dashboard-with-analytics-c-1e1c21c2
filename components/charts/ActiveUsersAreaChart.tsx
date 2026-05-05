"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { activeUsersData } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-xl">
        <p className="text-slate-400 text-xs mb-1 font-medium">{label}</p>
        <p className="text-white font-semibold text-sm">
          {payload[0].value.toLocaleString()} users
        </p>
      </div>
    );
  }
  return null;
};

export default function ActiveUsersAreaChart() {
  return (
    <div className="rounded-2xl bg-slate-900/60 border border-slate-800/60 p-5">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-white">Active Users Trend</h3>
        <p className="text-sm text-slate-500 mt-0.5">Monthly active user growth</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={activeUsersData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#64748b", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => (v / 1000).toFixed(0) + "K"}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="users"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#usersGradient)"
            dot={false}
            activeDot={{ r: 5, fill: "#6366f1", stroke: "#0f172a", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
