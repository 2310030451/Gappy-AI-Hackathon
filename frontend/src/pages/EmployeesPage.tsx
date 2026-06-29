import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import LoadingState from '../components/LoadingState';
import { aiApi } from '../lib/api';

type Agent = {
  agent: string;
  status: string;
  recommendation: string;
};

const EmployeesPage = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    aiApi.list().then(setAgents).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">AI Employees</p>
            <h2 className="text-2xl font-semibold text-white">Your autonomous operations team</h2>
          </div>
          <button className="rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">Create AI Employee</button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {agents.map((employee, index) => (
          <motion.div key={employee.agent} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-cyan-300">
                <Bot className="h-5 w-5" />
              </div>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">{employee.status}</div>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-white">{employee.agent}</h3>
            <p className="mt-4 text-sm text-slate-300">{employee.recommendation}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EmployeesPage;
