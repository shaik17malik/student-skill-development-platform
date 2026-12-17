import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity, ArrowRight, Award, FileText, FolderKanban,
  ShieldCheck, TrendingUp, Users, UserCheck,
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
    title: 'Audit Logs',
    description: 'Review administrator activity and important platform events.',
    path: '/admin/audit-logs',
    label: 'Review audit logs',
    icon: FileText,
    tone: 'violet',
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
  if (false) { return null; }

  return (
    <div className="mx-auto max-w-7xl space-y-6 sm:space-y-7">
      <section className="relative overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-r from-[#5142c7] via-[#6954df] to-[#9270ed] px-6 py-7 text-white shadow-lg shadow-violet-500/10 sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border-[22px] border-white/10" />
        <div className="pointer-events-none absolute right-14 top-10 h-36 w-36 rounded-full border border-white/15" />
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white/90">
              <ShieldCheck className="h-3.5 w-3.5" /> HOD WORKSPACE
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Welcome back, {user?.full_name?.split(' ')[0] || 'HOD'}.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">Your HOD workspace. Manage student access, learning content and assessments in one place.</p>
            <Link to="/admin/assessments" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-violet-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-50">
              Manage assessments <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border-[10px] border-white/15 bg-white/10 md:flex">
            <ShieldCheck className="h-16 w-16 text-white" strokeWidth={1.5} />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">HOD MANAGEMENT</p><h3 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">HOD tools</h3></div><span className="text-xs font-semibold text-slate-500 dark:text-slate-400">5 management areas</span></div>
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

    </div>
  );
}
