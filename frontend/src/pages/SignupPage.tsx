import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup({ ...form, role: 'owner' });
      navigate('/dashboard');
    } catch {
      setError('We could not create your workspace. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(91,124,255,0.22),_transparent_24%),linear-gradient(135deg,_#030712_0%,_#050816_45%,_#0b1120_100%)] px-4 py-10 text-slate-100">
      <div className="w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/70 shadow-2xl shadow-brand-500/10 backdrop-blur-xl">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-12 lg:p-14">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-sm text-slate-300">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              Launch in days, not quarters
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Bring every area of your business under one AI roof.</h1>
            <p className="mt-5 max-w-xl text-lg text-slate-400">Scale confidently with role-based workflows, approvals, predictive analytics, and beautiful reporting.</p>
          </div>
          <div className="border-t border-white/10 bg-slate-900/70 p-8 sm:p-12 lg:border-l lg:border-t-0">
            <h2 className="text-2xl font-semibold">Create your workspace</h2>
            <p className="mt-2 text-sm text-slate-400">Start with your business profile and invite your team.</p>
            <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
              <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Business name" required />
              <input name="email" value={form.email} onChange={handleChange} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Email" type="email" required />
              <input name="password" value={form.password} onChange={handleChange} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm outline-none ring-0" placeholder="Password" type="password" required />
              {error ? <p className="text-sm text-rose-300">{error}</p> : null}
              <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70">
                {loading ? 'Creating workspace...' : 'Get started'} <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-white">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
