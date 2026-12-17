import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    const result = await login(identifier.trim(), password, 'admin');
    setSubmitting(false);
    if (result.success && result.user?.role === 'admin') {
      navigate('/admin', { replace: true });
      return;
    }
    setError(result.message || 'Admin sign-in failed. Check your credentials.');
  };

  return (
    <main className="min-h-screen bg-[#f4f5fb] px-4 py-10 text-slate-900 dark:bg-[#283448] dark:text-slate-100 sm:grid sm:place-items-center">
      <div className="mx-auto w-full max-w-md">
        <nav aria-label="Portal navigation" className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-[#344158]">
          <Link to="/login" className="rounded-lg px-4 py-2 text-xs font-extrabold text-slate-600 transition hover:bg-violet-50 hover:text-violet-700 dark:text-slate-200 dark:hover:bg-slate-700">Student Portal</Link>
          <span aria-current="page" className="rounded-lg bg-violet-700 px-4 py-2 text-xs font-extrabold text-white">Admin Portal</span>
        </nav>
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 dark:border-slate-700 dark:bg-[#344158] dark:shadow-black/10">
          <div className="bg-gradient-to-br from-violet-700 via-indigo-700 to-blue-700 px-7 py-8 text-white">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-violet-100">Secure access</p>
            <h1 className="mt-2 text-2xl font-extrabold tracking-tight">Admin Portal</h1>
            <p className="mt-2 text-sm leading-6 text-white/80">Sign in with your Admin account to manage learning content and student assessments.</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-7">
            <div>
              <label htmlFor="admin-identifier" className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-100">Admin login ID</label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-3.5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100 dark:border-slate-600 dark:bg-[#29364a] dark:focus-within:ring-violet-950/50">
                <UserRound className="h-4 w-4 shrink-0 text-slate-400" />
                <input id="admin-identifier" autoComplete="username" required value={identifier} onChange={(event) => setIdentifier(event.target.value)} placeholder="Enter Admin login ID" className="h-12 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-100">Password</label>
              <div className="flex items-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-3.5 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100 dark:border-slate-600 dark:bg-[#29364a] dark:focus-within:ring-violet-950/50">
                <LockKeyhole className="h-4 w-4 shrink-0 text-slate-400" />
                <input id="admin-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" className="h-12 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="rounded-lg p-1 text-slate-500 hover:text-violet-700 dark:text-slate-300 dark:hover:text-white">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-5 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200">{error}</p>}
            <button type="submit" disabled={submitting} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-extrabold text-white shadow-md shadow-violet-700/20 transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? 'Verifying account…' : 'Sign in to Admin Portal'}
              {!submitting && <ShieldCheck className="h-4 w-4" />}
            </button>
            <p className="text-center text-[11px] leading-5 text-slate-500 dark:text-slate-300">Admin access is provided by the platform owner. Student registration cannot create an admin account.</p>
          </form>
        </section>
      </div>
    </main>
  );
}
