import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const ErrorPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(91,124,255,0.22),_transparent_24%),linear-gradient(135deg,_#030712_0%,_#050816_45%,_#0b1120_100%)] px-4 py-10 text-slate-100">
      <div className="w-full max-w-lg rounded-[32px] border border-white/10 bg-slate-950/70 p-10 text-center shadow-2xl shadow-brand-500/10 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold">Something went sideways</h1>
        <p className="mt-3 text-sm text-slate-400">The page you requested could not be found. Return to the control center and continue from there.</p>
        <Link to="/dashboard" className="mt-8 inline-flex rounded-2xl bg-gradient-to-r from-brand-500 to-cyan-400 px-4 py-3 font-semibold text-white">Go back home</Link>
      </div>
    </div>
  );
};

export default ErrorPage;
