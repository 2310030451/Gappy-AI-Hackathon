import { useEffect, useState } from 'react';
import { Download, FileText, Landmark } from 'lucide-react';
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import LoadingState from '../components/LoadingState';
import { financeApi } from '../lib/api';

type FinanceEntry = {
  id: number;
  type: string;
  amount: number;
  description?: string;
};

const FinancePage = () => {
  const [items, setItems] = useState<FinanceEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    financeApi.list().then(setItems).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  const revenue = items.filter((item) => item.type === 'invoice').reduce((sum, item) => sum + item.amount, 0);
  const expenses = items.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
  const pieData = [{ name: 'Revenue', value: revenue }, { name: 'Expenses', value: expenses }];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Finance</p>
            <h2 className="text-2xl font-semibold text-white">Capital command center</h2>
          </div>
          <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">
            <Download className="h-4 w-4" /> Export PDF
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Financial Mix</h3>
            <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">Live summary</div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} fill="#5b7cff" />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2 text-cyan-300">
              <Landmark className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">Invoices & Profit</h3>
            </div>
            <div className="space-y-3">
              {[
                `Revenue: $${revenue.toLocaleString()}`,
                `Expenses: $${expenses.toLocaleString()}`,
                `Profit: $${(revenue - expenses).toLocaleString()}`,
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <FileText className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">Export & Compliance</h3>
            </div>
            <p className="mt-3 text-sm text-slate-300">Generate downloadable invoices, PDFs, and clean financial summaries in one click.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancePage;
