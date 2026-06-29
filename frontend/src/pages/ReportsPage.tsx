import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';

const reportTypes = ['Daily Report', 'Weekly Report', 'Monthly Report', 'Business Insights', 'Forecast'];

const ReportsPage = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Reports</p>
            <h2 className="text-2xl font-semibold text-white">Executive reporting studio</h2>
          </div>
          <button className="rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">Generate Report</button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {reportTypes.map((report, index) => (
          <motion.div key={report} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <BarChart3 className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">{report}</h3>
            </div>
            <p className="mt-3 text-sm text-slate-300">Automated summaries and forecasts are available for every business cadence.</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
