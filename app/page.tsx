import DashboardShell from "@/components/layout/DashboardShell";
import KpiGrid from "@/components/dashboard/KpiGrid";
import RevenueLineChart from "@/components/charts/RevenueLineChart";
import SignupsBarChart from "@/components/charts/SignupsBarChart";
import ActiveUsersAreaChart from "@/components/charts/ActiveUsersAreaChart";
import TrafficDonutChart from "@/components/charts/TrafficDonutChart";
import RecentTransactionsTable from "@/components/dashboard/RecentTransactionsTable";

export default function DashboardPage() {
  return (
    <DashboardShell title="Dashboard Overview">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-slate-400 text-sm">
            Welcome back, <span className="text-white font-medium">Alex</span>. Here&apos;s what&apos;s happening.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-xl px-3 py-2 outline-none focus:border-indigo-500 transition-colors cursor-pointer">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>Last 12 months</option>
            <option>Year to date</option>
          </select>
          <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shadow-lg shadow-indigo-500/20">
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <KpiGrid />

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <RevenueLineChart />
        </div>
        <div>
          <TrafficDonutChart />
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SignupsBarChart />
        <ActiveUsersAreaChart />
      </div>

      {/* Transactions table */}
      <RecentTransactionsTable />
    </DashboardShell>
  );
}
