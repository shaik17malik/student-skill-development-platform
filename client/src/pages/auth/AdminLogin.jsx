import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, ShieldCheck, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true); setError('');
    const result = await login(identifier.trim(), password, 'admin');
    setSubmitting(false);
    if (result.success && result.user?.role === 'admin') {
      if (remember) localStorage.setItem('ssp_remember', '1');
      navigate('/admin', { replace: true });
      return;
    }
    setError(result.message || 'Admin sign-in failed. Check your credentials.');
  };

  return (
    <main className="min-h-screen grid place-items-center bg-[#f8f7ff] px-4 py-8 text-[#17133d]" style={{backgroundImage:'radial-gradient(ellipse at 8% 0%,#e9d9ff 0,transparent 36%),radial-gradient(ellipse at 100% 100%,#e8ddff 0,transparent 34%)'}}>
      <div className="w-full max-w-[480px]">
        <div className="mx-auto mb-4 grid h-[68px] w-[68px] place-items-center rounded-full bg-[#f0eaff] text-violet-700">
          <ShieldCheck className="h-8 w-8" />
        </div>
        <header className="mb-7 text-center">
          <h1 className="text-[30px] font-extrabold tracking-tight text-[#17133d]">Secure Admin Portal</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to access the SSDP admin dashboard</p>
        </header>
        <section className="rounded-[22px] border border-[#e8e4f0] bg-white p-7 shadow-[0_22px_55px_rgba(50,32,91,0.08)] sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="admin-identifier" className="mb-2 block text-[13px] font-bold text-[#24213a]">Admin Email Address</label>
              <div className="flex h-[50px] items-center gap-3 rounded-[13px] border border-[#dedbe7] px-3 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
                <Mail className="h-[18px] w-[18px] text-[#9565c5]" />
                <input id="admin-identifier" type="email" autoComplete="username" required value={identifier} onChange={e=>setIdentifier(e.target.value)} placeholder="Enter your admin email" className="h-full w-full bg-transparent text-sm outline-none placeholder:text-[#a0a2ae]" />
              </div>
            </div>
            <div>
              <label htmlFor="admin-password" className="mb-2 block text-[13px] font-bold text-[#24213a]">Password</label>
              <div className="flex h-[50px] items-center gap-3 rounded-[13px] border border-[#dedbe7] px-3 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
                <LockKeyhole className="h-[18px] w-[18px] text-[#9565c5]" />
                <input id="admin-password" type={showPassword?'text':'password'} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" className="h-full w-full bg-transparent text-sm outline-none placeholder:text-[#a0a2ae]" />
                <button type="button" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'} className="text-slate-500">{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button>
              </div>
            </div>
            <div className="flex items-center justify-between text-[13px] text-slate-500">
              <label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} className="h-[18px] w-[18px] accent-violet-600"/>Remember Me</label>
              <a href="/forgot-password" className="font-bold text-violet-700 hover:text-violet-900">Forgot Password?</a>
            </div>
            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-5 text-rose-700">{error}</p>}
            <button type="submit" disabled={submitting} className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-[#7737e9] to-[#9829e8] px-4 text-[15px] font-extrabold text-white shadow-lg shadow-violet-700/20 transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting?'Verifying account…':'Admin Login'} <ShieldCheck size={17}/>
            </button>
            <div className="flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-100"/><span>SECURE ACCESS</span><span className="h-px flex-1 bg-slate-100"/></div>
            <p className="text-center text-[12px] leading-5 text-slate-500">Authorized Access Only. Admin accounts are created by the platform owner.</p>
          </form>
        </section>
        <p className="mt-5 text-center text-[13px] text-slate-500"><a href="/login" className="font-bold text-violet-700 hover:text-violet-900">← Back to Student Login</a></p>
      </div>
    </main>
  );
}
