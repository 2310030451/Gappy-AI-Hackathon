import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BellRing } from 'lucide-react';
import EmptyState from '../components/EmptyState';
import LoadingState from '../components/LoadingState';
import { notificationsApi } from '../lib/api';

type NotificationItem = {
  id: number;
  title: string;
  message: string;
  severity: string;
};

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationsApi.list().then(setNotifications).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingState />;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Notifications</p>
            <h2 className="text-2xl font-semibold text-white">AI-driven alerts</h2>
          </div>
          <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">{notifications.length} active</div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        {notifications.length === 0 ? <EmptyState title="No alerts" description="You are all caught up for now." /> : <div className="space-y-3">{notifications.map((notification, index) => (
          <motion.div key={notification.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-2 text-cyan-300">
              <BellRing className="h-4 w-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-4">
                <p className="font-semibold text-white">{notification.title}</p>
                <span className="text-sm text-slate-400">{notification.severity}</span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{notification.message}</p>
            </div>
          </motion.div>
        ))}</div>}
      </div>
    </div>
  );
};

export default NotificationsPage;
