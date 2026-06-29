import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileText, Search, Sparkles } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { ordersApi, workflowApi } from '../lib/api';

type Order = {
  id: string;
  customer_name: string;
  status: string;
  total: number;
  notes?: string;
};

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const loadOrders = async () => {
      try {
        const result = await ordersApi.list();
        if (mounted) {
          setOrders(result ?? []);
        }
      } catch {
        if (mounted) {
          setOrders([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadOrders();
    return () => {
      mounted = false;
    };
  }, []);

  const runWorkflow = async () => {
    try {
      await workflowApi.run({ order_id: 'ORD-1001' });
      const refreshed = await ordersApi.list();
      setOrders(refreshed ?? []);
    } catch {
      setOrders((current) => current);
    }
  };

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Orders</p>
            <h2 className="text-2xl font-semibold text-white">Order orchestration</h2>
          </div>
          <button onClick={runWorkflow} className="rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">Run Workflow</button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Active Orders</h3>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">
              <Search className="h-4 w-4" /> Track live
            </div>
          </div>
          {orders.length === 0 ? <EmptyState title="No orders yet" description="Create a new order to kick off the workflow." /> : <div className="space-y-3">{orders.map((order, index) => (
            <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{order.id}</p>
                  <p className="text-sm text-slate-400">{order.customer_name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-300">{order.status}</p>
                  <p className="text-sm font-semibold text-white">${order.total}</p>
                </div>
              </div>
            </motion.div>
          ))}</div>}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2 text-cyan-300">
              <Sparkles className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">Approval Workflow</h3>
            </div>
            <div className="space-y-3">
              {['Sales AI received order', 'Inventory AI checked stock', 'Finance AI generated invoice', 'CEO AI requested approval'].map((step) => (
                <div key={step} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {step}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-cyan-300" />
              <h3 className="text-xl font-semibold text-white">Invoices & Analytics</h3>
            </div>
            <p className="mt-3 text-sm text-slate-300">Invoice automation and order analytics are connected to the dashboard and finance modules.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
