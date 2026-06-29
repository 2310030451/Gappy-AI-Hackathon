import { motion } from 'framer-motion';
import { Mail, MessageCircleMore, Sparkles, TrendingUp } from 'lucide-react';

const campaigns = [
  { title: 'AI Post Generator', detail: 'Create polished launch copy and product updates in seconds.' },
  { title: 'Email Campaign', detail: 'Launch segmented product updates and offers with brand-safe language.' },
  { title: 'WhatsApp Campaign', detail: 'Coordinate reminders, reactivation, and support flows.' },
  { title: 'Festival Campaign', detail: 'Build culturally tuned campaigns for seasonal launches.' },
];

const MarketingPage = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Marketing</p>
            <h2 className="text-2xl font-semibold text-white">Growth engine</h2>
          </div>
          <button className="rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white">Generate Campaign</button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-xl">
          <h3 className="text-xl font-semibold text-white">Campaign Suite</h3>
          <div className="mt-4 space-y-3">
            {campaigns.map((campaign, index) => (
              <motion.div key={campaign.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-2 text-cyan-300">
                    {campaign.title.includes('Email') ? <Mail className="h-4 w-4" /> : campaign.title.includes('WhatsApp') ? <MessageCircleMore className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{campaign.title}</p>
                    <p className="text-sm text-slate-400">{campaign.detail}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-cyan-500/20 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-2 text-cyan-300">
            <TrendingUp className="h-5 w-5" />
            <h3 className="text-xl font-semibold text-white">Social Calendar</h3>
          </div>
          <p className="mt-3 text-sm text-slate-300">Every campaign surfaces in one calendar with approvals, audience segments, and launch timing.</p>
        </div>
      </div>
    </div>
  );
};

export default MarketingPage;
