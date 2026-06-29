import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Plus, Sparkles, Tag } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { customersApi } from '../lib/api';

type Customer = {
  id: number;
  name: string;
  email: string;
  company?: string;
  tag: string;
  spend: number;
};

const CustomersPage = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadCustomers = async () => {
      try {
        const result = await customersApi.list();
        if (mounted) {
          setCustomers(result ?? []);
        }
      } catch {
        if (mounted) {
          setCustomers([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadCustomers();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Customers</p>
            <h2 className="text-2xl font-semibold text-white">CRM with AI context</h2>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
              <Filter className="h-4 w-4" /> Filter
            </button>
            <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">
              <Plus className="h-4 w-4" /> Add Customer
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Customer Directory</h3>
            <div className="rounded-full border border-brand-500/20 bg-brand-500/10 px-3 py-1 text-sm text-brand-200">Live CRM</div>
          </div>
          {customers.length === 0 ? <EmptyState title="No customers yet" description="Create your first customer record to get started." /> : <div className="space-y-3">{customers.map((customer, index) => (
            <motion.div key={customer.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{customer.name}</p>
                  <p className="text-sm text-slate-400">{customer.email}</p>
                  {customer.company ? <p className="text-sm text-slate-500">{customer.company}</p> : null}
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <Tag className="h-4 w-4 text-cyan-300" /> {customer.tag}
                  </div>
                  <p className="mt-1 text-sm font-medium text-white">${customer.spend.toLocaleString()}</p>
                </div>
              </div>
            </motion.div>
          ))}</div>}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2 text-cyan-300">
              <Sparkles className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">AI Customer Timeline</h3>
            </div>
            <div className="space-y-4">
              {['Order placed', 'Upsell recommended', 'Invoice paid', 'Feedback collected'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">{item}</div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-500/20 p-6 backdrop-blur-xl">
            <p className="text-sm text-slate-300">Notes & Tags</p>
            <p className="mt-2 text-lg font-semibold text-white">Automated suggestions highlight loyalty, risks, and upsell opportunities.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersPage;
