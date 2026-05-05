import KpiCard from "./KpiCard";
import { kpiData } from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { Activity, Users, TrendingDown, DollarSign } from "lucide-react";

// Using lucide icons that exist
import { ArrowUp } from "lucide-react";

const cards = [
  {
    title: "Monthly Revenue",
    value: formatCurrency(kpiData.revenue.value),
    change: kpiData.revenue.change,
    trend: kpiData.revenue.trend,
    icon: <DollarSign className="w-5 h-5" />,
    description: "vs. last month",
  },
  {
    title: "MRR",
    value: formatCurrency(kpiData.mrr.value),
    change: kpiData.mrr.change,
    trend: kpiData.mrr.trend,
    icon: <ArrowUp className="w-5 h-5" />,
    description: "Monthly Recurring Revenue",
  },
  {
    title: "Active Users",
    value: formatNumber(kpiData.activeUsers.value),
    change: kpiData.activeUsers.change,
    trend: kpiData.activeUsers.trend,
    icon: <Users className="w-5 h-5" />,
    description: "vs. last month",
  },
  {
    title: "Churn Rate",
    value: kpiData.churnRate.value + "%",
    change: kpiData.churnRate.change,
    trend: kpiData.churnRate.trend,
    icon: <Activity className="w-5 h-5" />,
    description: "Monthly churn",
  },
];

export default function KpiGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => (
        <KpiCard key={card.title} {...card} />
      ))}
    </div>
  );
}
