import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Barcode, Boxes } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { inventoryApi } from '../lib/api';

type InventoryItem = {
  id: number;
  name: string;
  sku: string;
  stock: number;
  category: string;
  supplier?: string;
};

const InventoryPage = () => {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    inventoryApi.list().then(setInventory).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Inventory</p>
            <h2 className="text-2xl font-semibold text-white">Stock intelligence</h2>
          </div>
          <button className="rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">Add Product</button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Products</h3>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">
              <Barcode className="h-4 w-4" /> Barcode ready
            </div>
          </div>
          {inventory.length === 0 ? <EmptyState title="No inventory items" description="Create a product to start tracking stock." /> : <div className="space-y-3">{inventory.map((item, index) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.sku} • {item.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-300">Stock: {item.stock}</p>
                  <p className="text-sm text-slate-400">{item.supplier}</p>
                </div>
              </div>
            </motion.div>
          ))}</div>}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2 text-amber-300">
              <AlertTriangle className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">Low Stock Alerts</h3>
            </div>
            <div className="space-y-3">
              {inventory.filter((item) => item.stock < 5).length === 0 ? <p className="text-sm text-slate-300">No stock alerts right now.</p> : inventory.filter((item) => item.stock < 5).map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">{item.name} needs replenishment</div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-500/20 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              <Boxes className="h-5 w-5" />
              <h3 className="text-xl font-semibold text-white">Inventory Analytics</h3>
            </div>
            <p className="mt-3 text-sm text-slate-300">Forecasting and purchase requests are prepared automatically when demand spikes.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryPage;
