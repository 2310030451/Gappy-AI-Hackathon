import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, UserCircle2 } from 'lucide-react';

const settingsSections = [
  { title: 'Profile Management', detail: 'Maintain your business profile, owners, and preferences.' },
  { title: 'Role Based Access', detail: 'Assign permissions across AI employees and human team members.' },
  { title: 'Theme Switch', detail: 'Flip between dark, light, and ambient themes in one click.' },
  { title: 'Voice Assistant', detail: 'Enable voice commands for approvals and commands.' },
];

const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex items-center gap-2 text-cyan-300">
          <ShieldCheck className="h-5 w-5" />
          <h2 className="text-2xl font-semibold text-white">Settings</h2>
        </div>
        <p className="mt-2 text-sm text-slate-400">Manage the operating system that powers your company.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {settingsSections.map((section, index) => (
          <motion.div key={section.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-cyan-300">
              {section.title.includes('Profile') ? <UserCircle2 className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
              <h3 className="text-xl font-semibold text-white">{section.title}</h3>
            </div>
            <p className="mt-3 text-sm text-slate-300">{section.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SettingsPage;
