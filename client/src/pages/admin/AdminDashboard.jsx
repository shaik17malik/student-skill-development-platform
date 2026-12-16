import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, ArrowRight, Award, FileText, FolderKanban, Settings,
  ShieldCheck, TrendingUp, Users, UserCheck, ChartNoAxesCombined,
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Spinner from '../../components/Spinner';

const ADMIN_ACTIONS = [
  {
    title: 'User Directory',
    description: 'Review student accounts, update account status and manage access.',
    path: '/admin/users',
    label: 'Manage users',
    icon: Users,
    tone: 'violet',
  },
  {
    title: 'Assessment Management',
    description: 'Create, edit and publish student assessments with solutions.',
    path: '/admin/assessments',
    label: 'Manage assessments',
    icon: Award,
    tone: 'blue',
  },
  {
    title: 'Student Allocation',
    description: 'Review student assignments and manage mentor allocations.',
    path: '/admin/assignments',
    label: 'View allocations',
    icon: UserCheck,
    tone: 'mint',
  },
  {
    title: 'Modules & Categories',
    description: 'Maintain learning modules, topics, examples and publishing status.',
    path: '/admin/modules',
    label: 'Manage curriculum',
    icon: FolderKanban,
    tone: 'peach',
  },
  {
    title: 'Platform Analytics',
    description: 'Monitor participation, assessment activity and learning outcomes.',
    path: '/admin/analytics',
    label: 'View analytics',
    icon: ChartNoAxesCombined,
    tone: 'blue',
  },
  {
    title: 'Audit Logs',
    description: 'Review administrator activity and important platform events.',
    path: '/admin/audit-logs',
    label: 'Review audit logs',
    icon: FileText,
    tone: 'violet',
  },
  {
    title: 'Platform Settings',
    description: 'Review platform configuration and operational settings.',
    path: '/admin/settings',
    label: 'Open settings',
    icon: Settings,
    tone: 'mint',
  },
];

const TONES = {
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-200',
  blue: 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-200',
  mint: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200',
  peach: 'bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-200',
};

export default function AdminDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    const fetchAnalytics = async () => {
      setLoading(true);
      setLoadError('');
      try {
        const res = await api.get('/admin/analytics');
        if (active && res.data?.success) setData(res.data.data);
        else if (active) setLoadError('Analytics are not available right now.');
      } catch (error) {
        if (active) setLoadError('Could not load platform statistics. You can still use the admin tools below.');
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchAnalytics();
    return () => { active = false; };
  }, []);

  const stats = [
    { label: 'Total students', value: data?.total_students ?? '—', note: `${data?.active_students ?? 0} active accounts`, icon: Users, dot: 'bg-violet-500' },
    { label: 'Faculty mentors', value: data?.total_faculty ?? '—', note: 'Registered mentor accounts', icon: UserCheck, dot: 'bg-amber-500' },
    { label: 'Published modules', value: data?.published_modules ?? '—', note: 'Available learning content', icon: FolderKanban, dot: 'bg-emerald-500' },
    { label: 'Assessments taken', value: data?.total_assessments_taken ?? '—', note: `${data?.pending_reviews ?? 0} pending reviews`, icon: Activity, dot: 'bg-sky-500' },
  ];

  if (loading) {
    return <div className="flex justify-center py-24"><Spinner size="lg" label="Loading admin workspace..." /></div>;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 sm:space-y-7">
      <section className="relative overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-r from-[#5142c7] via-[#6954df] to-[#9270ed] px-6 py-7 text-white shadow-lg shadow-violet-500/10 sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border-[22px] border-white/10" />
        <div className="pointer-events-none absolute right-14 top-10 h-36 w-36 rounded-full border border-white/15" />
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white/90">
              <ShieldCheck className="h-3.5 w-3.5" /> ADMIN WORKSPACE
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Welcome back, {user?.full_name?.split(' ')[0] || 'Administrator'}.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">Your platform control centre. Manage student access, learning content and assessments in one place.</p>
            <Link to="/admin/assessments" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-50">
              Manage assessments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border-[10px] border-white/15 bg-white/10 md:flex">
            <ShieldCheck className="h-16 w-16 text-white" strokeWidth={1.5} />
          </div>
        </div>
      </section>

      {loadError && <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">{loadError}</p>}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {stats.map(({ label, value, note, icon: Icon, dot }) => (
          <article key={label} className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800 sm:p-5">
            <div className="flex items-center justify-between gap-2"><span className={`h-2.5 w-2.5 rounded-full ${dot}`} /><Icon className="h-5 w-5 text-slate-400" /></div>
            <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-2xl">{value}</p>
            <p className="mt-1 text-[10px] leading-4 text-slate-500 dark:text-slate-400">{note}</p>
          </article>
        ))}
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">PLATFORM MANAGEMENT</p><h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">Admin tools</h3></div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">7 management areas</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {ADMIN_ACTIONS.map(({ title, description, path, label, icon: Icon, tone }) => (
            <Link key={path} to={path} className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 dark:hover:border-violet-700">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${TONES[tone]}`}><Icon className="h-5 w-5" /></div>
              <h4 className="mt-4 text-sm font-extrabold text-slate-900 dark:text-white">{title}</h4>
              <p className="mt-2 min-h-10 text-xs leading-5 text-slate-500 dark:text-slate-400">{description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-violet-700 transition group-hover:gap-2 dark:text-violet-300">{label} <ArrowRight className="h-3.5 w-3.5" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 lg:col-span-2">
          <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">PLATFORM HEALTH</p><h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">Administration overview</h3></div><TrendingUp className="h-5 w-5 text-violet-500" /></div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-900/50"><p className="text-xs text-slate-500 dark:text-slate-400">Active student accounts</p><p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{data?.active_students ?? '—'}</p></div>
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-900/50"><p className="text-xs text-slate-500 dark:text-slate-400">Assessments awaiting review</p><p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{data?.pending_reviews ?? '—'}</p></div>
          </div>
        </article>
        <article className="flex flex-col justify-between rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-100 p-5 dark:border-violet-900 dark:from-violet-950/50 dark:to-indigo-950/40">
          <div><div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-700 text-white"><ShieldCheck className="h-5 w-5" /></span><span className="text-sm font-extrabold text-violet-950 dark:text-violet-100">Security & oversight</span></div><p className="mt-5 text-sm font-bold text-slate-900 dark:text-white">Keep your platform organised</p><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">Review audit entries and platform settings as part of your regular administration checks.</p></div>
          <Link to="/admin/audit-logs" className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-violet-800">Review audit logs <ArrowRight className="h-4 w-4" /></Link>
        </article>
      </section>
    </div>
  );
}
