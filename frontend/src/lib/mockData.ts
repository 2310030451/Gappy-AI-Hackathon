export const dashboardSummary = {
  revenue: 248400,
  expenses: 98250,
  profit: 150150,
  orders: 184,
  customers: 1280,
  inventory: 93,
  growth: 18.2,
  tasks: 7,
  pendingApprovals: 3,
  lowStock: 5,
};

export const salesTrend = [
  { month: 'Jan', revenue: 20000, orders: 18 },
  { month: 'Feb', revenue: 24000, orders: 22 },
  { month: 'Mar', revenue: 28000, orders: 26 },
  { month: 'Apr', revenue: 31000, orders: 29 },
  { month: 'May', revenue: 37000, orders: 31 },
  { month: 'Jun', revenue: 42000, orders: 35 },
];

export const financeData = [
  { name: 'Revenue', value: 248400 },
  { name: 'Expenses', value: 98250 },
  { name: 'Profit', value: 150150 },
];

export const customers = [
  { id: 1, name: 'Aarav Patel', email: 'aarav@northstar.com', tag: 'VIP', spend: 12400 },
  { id: 2, name: 'Meera Shah', email: 'meera@elevate.io', tag: 'Returning', spend: 6800 },
  { id: 3, name: 'Noah Chen', email: 'noah@zenlabs.co', tag: 'New', spend: 3200 },
];

export const orders = [
  { id: 'ORD-1024', customer: 'Aarav Patel', status: 'Completed', total: 1240, date: '2026-06-28' },
  { id: 'ORD-1025', customer: 'Meera Shah', status: 'Processing', total: 860, date: '2026-06-29' },
  { id: 'ORD-1026', customer: 'Noah Chen', status: 'Awaiting Approval', total: 560, date: '2026-06-29' },
];

export const inventory = [
  { id: 1, name: 'Aurora Headset', sku: 'AUR-001', stock: 12, category: 'Hardware', supplier: 'Nova Supply' },
  { id: 2, name: 'Lumen Keyboard', sku: 'LUM-002', stock: 3, category: 'Accessories', supplier: 'BlueDock' },
  { id: 3, name: 'Flux Mouse', sku: 'FLX-003', stock: 18, category: 'Accessories', supplier: 'BlueDock' },
];

export const aiEmployees = [
  { name: 'Sales AI', role: 'Revenue Growth', status: 'Active', description: 'Answers customers, recommends products, and triggers upsell flows.' },
  { name: 'Inventory AI', role: 'Supply Chain', status: 'Active', description: 'Detects shortages and prepares purchase requests automatically.' },
  { name: 'Finance AI', role: 'Cashflow', status: 'Active', description: 'Generates invoices and summarizes profit and expenses.' },
  { name: 'Marketing AI', role: 'Growth', status: 'Standby', description: 'Builds campaigns across email, WhatsApp, and social media.' },
  { name: 'CEO AI', role: 'Oversight', status: 'Active', description: 'Monitors business health and requests approval for major actions.' },
];

export const notifications = [
  { title: 'Low stock alert', detail: 'Lumen Keyboard is below minimum threshold.', time: '5m ago' },
  { title: 'Invoice created', detail: 'Invoice #INV-2402 was generated for ORD-1024.', time: '18m ago' },
  { title: 'Approval required', detail: 'CEO AI requested owner approval for a large order.', time: '1h ago' },
];
