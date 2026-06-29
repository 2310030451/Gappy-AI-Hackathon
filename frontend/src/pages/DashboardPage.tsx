import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Brain, CheckCircle2, CircleDollarSign, Package, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Bar, BarChart } from 'recharts';
import LoadingState from '../components/LoadingState';
import { dashboardApi } from '../lib/api';

type DashboardData = {
  revenue: number;
  expenses: number;
  profit: number;
  orders: number;
  customers: number;
  inventory: number;
  growth: number;
  tasks: number;
  pendingApprovals: number;
  lowStock: number;
};

const statCards = [
  { title: 'Revenue', icon: CircleDollarSign },
  { title: 'Expenses', icon: Package },
  { title: 'Profit', icon: TrendingUp },
  { title: 'Orders', icon: ShoppingBag },
];

const fallbackDashboardData: DashboardData = {
  revenue: 128500,
  expenses: 48200,
  profit: 80300,
  orders: 243,
  customers: 1280,
  inventory: 93,
  growth: 18,
  tasks: 7,
  pendingApprovals: 3,
  lowStock: 2,
};

const DashboardPage = () => {
  const [data, setData] = useState<DashboardData | null>(fallbackDashboardData);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadDashboard = async () => {
      try {
        const result = await dashboardApi.get();
        if (mounted) {
          setData(result ?? fallbackDashboardData);
        }
      } catch {
        if (mounted) {
          setData(fallbackDashboardData);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadDashboard();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading || !data) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          const value = card.title === 'Revenue' ? `$${data.revenue.toLocaleString()}` : card.title === 'Expenses' ? `$${data.expenses.toLocaleString()}` : card.title === 'Profit' ? `$${data.profit.toLocaleString()}` : data.orders.toString();
          return (
            <motion.div key={card.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">{card.title}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-sm text-emerald-400">+{data.growth}% vs last month</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Revenue Growth</p>
              <h2 className="text-xl font-semibold text-white">Performance Trend</h2>
            </div>
            <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">+{data.growth}% growth</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{ month: 'Jan', revenue: 20000 }, { month: 'Feb', revenue: 24000 }, { month: 'Mar', revenue: 28000 }, { month: 'Apr', revenue: 31000 }, { month: 'May', revenue: 37000 }, { month: 'Jun', revenue: 42000 }] }>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5b7cff" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#5b7cff" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#5b7cff" fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Business Health</p>
              <h2 className="text-xl font-semibold text-white">Scoreboard</h2>
            </div>
            <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">92 / 100</div>
          </div>
          <div className="space-y-3">
            {[
              ['Customers', data.customers, '+7.1%'],
              ['Inventory', `${data.inventory}%`, 'Healthy'],
              ['Tasks', data.tasks, 'On track'],
              ['Approvals', data.pendingApprovals, 'Pending'],
            ].map(([label, value, note]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <div>
                  <p className="text-sm text-slate-400">{label}</p>
                  <p className="text-lg font-semibold text-white">{value}</p>
                </div>
                <p className="text-sm text-slate-300">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Monthly Analytics</p>
              <h2 className="text-xl font-semibold text-white">Revenue vs Expenses</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">Updated live</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{ month: 'Jan', revenue: 20000 }, { month: 'Feb', revenue: 24000 }, { month: 'Mar', revenue: 28000 }, { month: 'Apr', revenue: 31000 }, { month: 'May', revenue: 37000 }, { month: 'Jun', revenue: 42000 }] }>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#5b7cff" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">AI Recommendations</h2>
              <Brain className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="space-y-3">
              {['Launch a summer bundle for high-intent customers.', 'Reorder Lumen Keyboard tomorrow to prevent stockout.', 'Approve invoice automation for faster cash flow.'].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400" />
                  <p className="text-sm text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-cyan-300" />
              <h2 className="text-xl font-semibold text-white">Operations Pulse</h2>
            </div>
            <p className="mt-3 text-sm text-slate-300">Your AI employees are handling 63% of incoming workflows while you stay focused on growth.</p>
            <a href="/employees" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
              Inspect AI Employees <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
