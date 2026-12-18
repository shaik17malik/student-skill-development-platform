import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react';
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
    setSubmitting(true);
    setError('');
    try {
      const result = await login(identifier.trim(), password, 'admin');
      if (result.success && result.user?.role === 'admin') {
        if (remember) localStorage.setItem('ssp_remember', '1');
        else localStorage.removeItem('ssp_remember');
        navigate('/admin', { replace: true });
      } else {
        setError(result.message || 'Admin sign-in failed. Check your credentials.');
      }
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen grid place-items-center bg-[#f8f7ff] px-4 py-8 text-[#17133d]" style={{ backgroundImage: 'radial-gradient(ellipse at 8% 0%,#e9d9ff 0,transparent 36%),radial-gradient(ellipse at 100% 100%,#e8ddff 0,transparent 34%)' }}>
      <div className="w-full max-w-[510px]">
        <section className="rounded-[28px] border border-[#eeeaf5] bg-white px-7 py-9 shadow-[0_22px_55px_rgba(50,32,91,0.08)] sm:px-10 sm:py-10">
          <div className="mx-auto mb-5 grid h-[70px] w-[70px] place-items-center rounded-full bg-[#f1ebff] text-[#7940c9]">
            <LockKeyhole size={30} strokeWidth={1.9} />
          </div>
          <header className="mb-7 text-center">
            <h1 className="text-[29px] font-extrabold tracking-[-1px] text-[#17133d]">Welcome Back!</h1>
            <p className="mt-2 text-[16px] text-[#777785]">Sign in to continue your journey</p>
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex h-[57px] items-center gap-3 rounded-[14px] border border-[#dedbe7] px-4 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <Mail size={19} className="shrink-0 text-[#9565c5]" />
              <input aria-label="Admin email address" type="email" autoComplete="username" required value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="admin@college.edu" className="h-full w-full bg-transparent text-[15px] text-[#24213a] outline-none placeholder:text-[#a0a2ae]" />
            </div>

            <div className="flex h-[57px] items-center gap-3 rounded-[14px] border border-[#dedbe7] px-4 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <LockKeyhole size={19} className="shrink-0 text-[#9565c5]" />
              <input aria-label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="h-full w-full bg-transparent text-[15px] text-[#24213a] outline-none placeholder:text-[#a0a2ae]" />
              <button type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="shrink-0 text-[#747987]">{showPassword ? <EyeOff size={19}/> : <Eye size={19}/>}</button>
            </div>

            <div className="flex items-center justify-between gap-3 text-[14px] text-[#686879]">
              <label className="flex cursor-pointer items-center gap-2"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="h-[19px] w-[19px] accent-[#8038e8]"/>Remember Me</label>
              <a href="/forgot-password" className="font-semibold text-[#7143aa] hover:text-violet-800">Forgot Password?</a>
            </div>

            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-5 text-rose-700">{error}</p>}

            <button type="submit" disabled={submitting} className="flex h-[55px] w-full items-center justify-center rounded-[14px] bg-gradient-to-r from-[#7737e9] to-[#9829e8] text-[16px] font-extrabold text-white shadow-[0_8px_16px_rgba(128,56,223,0.22)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? 'Signing in…' : 'Login'}
            </button>

            <div className="flex items-center gap-4 py-1 text-[14px] text-[#9999a5]"><span className="h-px flex-1 bg-[#eceaf0]"/><span>or</span><span className="h-px flex-1 bg-[#eceaf0]"/></div>

            <button type="button" onClick={() => setError('Google sign-in is not configured for this deployment.')} className="flex h-[51px] w-full items-center justify-center gap-3 rounded-[14px] border border-[#dedbe7] bg-white text-[15px] font-semibold text-[#30303c] hover:bg-[#faf9fc]">
              <span className="text-[20px] font-extrabold text-[#d34a3d]">G</span>Continue with Google
            </button>

            <div className="flex justify-center gap-3 pt-1">
              <button type="button" onClick={() => navigate('/login')} className="rounded-[10px] border border-[#e4d9fa] bg-[#f1eaff] px-4 py-2 text-[13px] font-semibold text-[#6134a9] hover:bg-[#e9ddff]">Student Demo</button>
              <button type="button" onClick={() => setError('Enter your administrator email and password above to access the admin portal.')} className="rounded-[10px] border border-[#e4d9fa] bg-[#f8f6fc] px-4 py-2 text-[13px] font-semibold text-[#6134a9] hover:bg-[#f1eaff]">Admin Demo</button>
            </div>
          </form>
        </section>
        <p className="mt-5 text-center text-[14px] text-[#777889]">Authorized administrator? <a href="/login" className="font-bold text-[#7143aa] hover:text-violet-800">Student Login</a></p>
      </div>
    </main>
  );
}
