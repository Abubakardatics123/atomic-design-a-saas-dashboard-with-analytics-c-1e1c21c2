export const revenueData = [
  { month: "Jan", revenue: 42000, mrr: 38000 },
  { month: "Feb", revenue: 47500, mrr: 41000 },
  { month: "Mar", revenue: 51200, mrr: 44500 },
  { month: "Apr", revenue: 49800, mrr: 43200 },
  { month: "May", revenue: 58300, mrr: 51000 },
  { month: "Jun", revenue: 63100, mrr: 55800 },
  { month: "Jul", revenue: 71400, mrr: 62000 },
  { month: "Aug", revenue: 68900, mrr: 60500 },
  { month: "Sep", revenue: 76200, mrr: 67000 },
  { month: "Oct", revenue: 82500, mrr: 73000 },
  { month: "Nov", revenue: 89100, mrr: 79500 },
  { month: "Dec", revenue: 96400, mrr: 86000 },
];

export const signupsData = [
  { period: "Week 1", signups: 320, churned: 45 },
  { period: "Week 2", signups: 410, churned: 38 },
  { period: "Week 3", signups: 375, churned: 52 },
  { period: "Week 4", signups: 490, churned: 41 },
  { period: "Week 5", signups: 520, churned: 35 },
  { period: "Week 6", signups: 445, churned: 48 },
  { period: "Week 7", signups: 610, churned: 30 },
  { period: "Week 8", signups: 580, churned: 43 },
];

export const activeUsersData = [
  { date: "Jan", users: 8200 },
  { date: "Feb", users: 9100 },
  { date: "Mar", users: 10400 },
  { date: "Apr", users: 9800 },
  { date: "May", users: 11600 },
  { date: "Jun", users: 13200 },
  { date: "Jul", users: 14800 },
  { date: "Aug", users: 14100 },
  { date: "Sep", users: 16300 },
  { date: "Oct", users: 17900 },
  { date: "Nov", users: 19500 },
  { date: "Dec", users: 21200 },
];

export const trafficSourceData = [
  { name: "Organic Search", value: 38, color: "#6366f1" },
  { name: "Paid Ads", value: 27, color: "#8b5cf6" },
  { name: "Referral", value: 19, color: "#a78bfa" },
  { name: "Direct", value: 16, color: "#c4b5fd" },
];

export const recentTransactions = [
  {
    id: "TXN-001",
    user: "Alice Johnson",
    email: "alice@acmecorp.com",
    amount: 299,
    plan: "Pro",
    status: "completed",
    date: "2024-12-18",
  },
  {
    id: "TXN-002",
    user: "Bob Martinez",
    email: "bob@startupxyz.io",
    amount: 99,
    plan: "Starter",
    status: "completed",
    date: "2024-12-18",
  },
  {
    id: "TXN-003",
    user: "Carol White",
    email: "carol@techventures.com",
    amount: 799,
    plan: "Enterprise",
    status: "pending",
    date: "2024-12-17",
  },
  {
    id: "TXN-004",
    user: "David Kim",
    email: "david@growthco.net",
    amount: 299,
    plan: "Pro",
    status: "completed",
    date: "2024-12-17",
  },
  {
    id: "TXN-005",
    user: "Eva Chen",
    email: "eva@innovatelabs.co",
    amount: 99,
    plan: "Starter",
    status: "failed",
    date: "2024-12-16",
  },
  {
    id: "TXN-006",
    user: "Frank Rivera",
    email: "frank@scalehq.com",
    amount: 799,
    plan: "Enterprise",
    status: "completed",
    date: "2024-12-16",
  },
  {
    id: "TXN-007",
    user: "Grace Lee",
    email: "grace@cloudbase.io",
    amount: 299,
    plan: "Pro",
    status: "refunded",
    date: "2024-12-15",
  },
  {
    id: "TXN-008",
    user: "Henry Park",
    email: "henry@devstudio.app",
    amount: 99,
    plan: "Starter",
    status: "completed",
    date: "2024-12-15",
  },
];

export const usersTableData = [
  {
    id: "USR-001",
    name: "Alice Johnson",
    email: "alice@acmecorp.com",
    plan: "Pro",
    status: "active",
    joined: "2024-01-15",
    revenue: 3588,
  },
  {
    id: "USR-002",
    name: "Bob Martinez",
    email: "bob@startupxyz.io",
    plan: "Starter",
    status: "active",
    joined: "2024-02-03",
    revenue: 1188,
  },
  {
    id: "USR-003",
    name: "Carol White",
    email: "carol@techventures.com",
    plan: "Enterprise",
    status: "active",
    joined: "2024-01-28",
    revenue: 9588,
  },
  {
    id: "USR-004",
    name: "David Kim",
    email: "david@growthco.net",
    plan: "Pro",
    status: "inactive",
    joined: "2024-03-10",
    revenue: 897,
  },
  {
    id: "USR-005",
    name: "Eva Chen",
    email: "eva@innovatelabs.co",
    plan: "Starter",
    status: "active",
    joined: "2024-04-22",
    revenue: 792,
  },
  {
    id: "USR-006",
    name: "Frank Rivera",
    email: "frank@scalehq.com",
    plan: "Enterprise",
    status: "active",
    joined: "2024-02-14",
    revenue: 7992,
  },
  {
    id: "USR-007",
    name: "Grace Lee",
    email: "grace@cloudbase.io",
    plan: "Pro",
    status: "churned",
    joined: "2024-05-01",
    revenue: 597,
  },
  {
    id: "USR-008",
    name: "Henry Park",
    email: "henry@devstudio.app",
    plan: "Starter",
    status: "active",
    joined: "2024-06-18",
    revenue: 594,
  },
];

export const kpiData = {
  revenue: { value: 96400, change: 8.2, trend: "up" as const },
  mrr: { value: 86000, change: 8.2, trend: "up" as const },
  activeUsers: { value: 21200, change: 8.7, trend: "up" as const },
  churnRate: { value: 2.4, change: -0.3, trend: "down" as const },
};

export const analyticsPageData = {
  pageViews: [
    { date: "Mon", views: 4200, sessions: 3100 },
    { date: "Tue", views: 5800, sessions: 4200 },
    { date: "Wed", views: 5100, sessions: 3800 },
    { date: "Thu", views: 6400, sessions: 4900 },
    { date: "Fri", views: 7200, sessions: 5500 },
    { date: "Sat", views: 3900, sessions: 2800 },
    { date: "Sun", views: 3200, sessions: 2300 },
  ],
  deviceBreakdown: [
    { name: "Desktop", value: 54, color: "#6366f1" },
    { name: "Mobile", value: 33, color: "#8b5cf6" },
    { name: "Tablet", value: 13, color: "#a78bfa" },
  ],
  bounceRate: [
    { month: "Jan", rate: 42 },
    { month: "Feb", rate: 39 },
    { month: "Mar", rate: 37 },
    { month: "Apr", rate: 41 },
    { month: "May", rate: 35 },
    { month: "Jun", rate: 33 },
    { month: "Jul", rate: 30 },
    { month: "Aug", rate: 32 },
    { month: "Sep", rate: 28 },
    { month: "Oct", rate: 27 },
    { month: "Nov", rate: 25 },
    { month: "Dec", rate: 24 },
  ],
};
