import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Boxes, BriefcaseBusiness, ChartColumnBig, CircleDollarSign, LayoutDashboard, Package, Settings, ShoppingBag, Sparkles, Users } from 'lucide-react';

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { name: 'Customers', icon: Users, href: '/customers' },
  { name: 'Orders', icon: ShoppingBag, href: '/orders' },
  { name: 'Inventory', icon: Boxes, href: '/inventory' },
  { name: 'Finance', icon: CircleDollarSign, href: '/finance' },
  { name: 'Marketing', icon: Sparkles, href: '/marketing' },
  { name: 'AI Employees', icon: BriefcaseBusiness, href: '/employees' },
  { name: 'Reports', icon: ChartColumnBig, href: '/reports' },
  { name: 'Notifications', icon: Bell, href: '/notifications' },
  { name: 'Settings', icon: Settings, href: '/settings' },
];

const Layout = () => {
  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-4 lg:flex-row lg:px-6 lg:py-6">
        <aside className="w-full rounded-3xl border border-white/10 bg-slate-950/70 p-4 shadow-2xl shadow-brand-500/10 backdrop-blur-xl lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-72">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-400 text-white">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-semibold">BusinessOS AI</p>
              <p className="text-sm text-slate-400">Your First AI Employee</p>
            </div>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                      isActive ? 'bg-white/10 text-white shadow-glow' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
          <div className="mt-8 rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-500/20 to-cyan-500/10 p-4">
            <p className="text-sm font-semibold">AI Workflow</p>
            <p className="mt-2 text-sm text-slate-400">Orders, inventory, finance, and approvals operate in one intelligent loop.</p>
          </div>
        </aside>

        <main className="flex-1">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.25 }} className="space-y-6">
            <header className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-900/70 px-5 py-4 backdrop-blur-xl">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Operations Control Center</p>
                <h1 className="text-2xl font-semibold text-white">AI-powered business operations</h1>
              </div>
              <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
                Role: Owner • Supervision mode
              </div>
            </header>
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
