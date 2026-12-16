import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, FileCheck, BookOpen, ClipboardList, BarChart3,
  Menu, X, Sun, Moon, LogOut, ArrowRight,
} from 'lucide-react';

const NAV = [
  { label: 'Overview', path: '/faculty', icon: LayoutDashboard },
  { label: 'My Students', path: '/faculty/students', icon: Users },
  { label: 'Assessments', path: '/faculty/assessments', icon: FileCheck },
  { label: 'Learning Modules', path: '/faculty/modules', icon: BookOpen },
  { label: 'Submissions', path: '/faculty/submissions', icon: ClipboardList },
  { label: 'Cohort Reports', path: '/faculty/reports', icon: BarChart3 },
];

export default function FacultyWorkspaceLayout({ user, theme, toggleTheme, handleLogout }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const active = NAV.find((item) => item.path === '/faculty'
    ? location.pathname === '/faculty'
    : location.pathname === item.path || location.pathname.startsWith(item.path + '/'));
  const navLink = (selected) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${selected
    ? 'bg-violet-100 text-violet-800 dark:bg-violet-950/60 dark:text-violet-200'
    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'}`;

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800 dark:bg-[#283448] dark:text-slate-100 md:flex">
      {mobileMenuOpen && <button type="button" aria-label="Close faculty menu" className="fixed inset-0 z-40 bg-slate-950/40 md:hidden" onClick={() => setMobileMenuOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-slate-200 bg-white px-4 py-5 shadow-xl transition-transform dark:border-slate-700 dark:bg-slate-900 md:sticky md:top-0 md:h-screen md:translate-x-0 md:shadow-none ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center justify-between px-1">
          <Link to="/faculty" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 text-lg font-black text-white shadow-md">◆</span>
            <span><span className="block text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">SkillSpace</span><span className="mt-0.5 block text-[9px] font-bold tracking-[0.18em] text-slate-400">FACULTY WORKSPACE</span></span>
          </Link>
          <button type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden"><X className="h-5 w-5" /></button>
        </div>
        <p className="mb-3 px-3 text-[10px] font-extrabold tracking-[0.18em] text-slate-400">FACULTY TOOLS</p>
        <nav className="flex-1 space-y-1">
          {NAV.map(({label,path,icon:Icon}) => {
            const selected = active?.path === path;
            return <Link key={path} to={path} onClick={() => setMobileMenuOpen(false)} className={navLink(selected)}><Icon className="h-[18px] w-[18px]" /><span>{label}</span></Link>;
          })}
        </nav>
        <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-4 dark:border-violet-900/50 dark:from-violet-950/50 dark:to-indigo-950/40">
          <p className="text-xs font-extrabold text-violet-950 dark:text-violet-100">Support student growth</p>
          <p className="mt-1 text-[11px] leading-4 text-violet-700/80 dark:text-violet-200/70">Create lessons, check assessments and guide your assigned students.</p>
          <Link to="/faculty/assessments" onClick={() => setMobileMenuOpen(false)} className="mt-3 inline-flex items-center gap-1 rounded-lg bg-violet-700 px-3 py-2 text-[11px] font-bold text-white hover:bg-violet-800">Create assessment <ArrowRight className="h-3 w-3" /></Link>
        </div>
        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 px-1 pt-4 dark:border-slate-800">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-extrabold text-violet-700 dark:bg-violet-900/50 dark:text-violet-200">{user?.full_name?.charAt(0) || 'F'}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold text-slate-800 dark:text-slate-100">{user?.full_name}</span><span className="block truncate text-[10px] text-slate-500 dark:text-slate-400">Faculty account</span></span>
          <button type="button" onClick={handleLogout} title="Sign out" className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"><LogOut className="h-4 w-4" /></button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setMobileMenuOpen(true)} aria-label="Open faculty menu" className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"><Menu className="h-5 w-5" /></button>
            <div className="min-w-0"><p className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:block">Faculty workspace</p><h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:mt-0.5 sm:text-xl">{active?.label || 'Overview'}</h1></div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800">{theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}</button>
            <span className="hidden text-xs font-semibold text-slate-500 dark:text-slate-400 sm:block">{user?.full_name}</span>
            <button type="button" onClick={handleLogout} aria-label="Sign out" className="rounded-xl p-2.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-300 dark:hover:bg-rose-950/40"><LogOut className="h-[18px] w-[18px]" /></button>
          </div>
        </header>
        <main className="min-h-[calc(100vh-76px)] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 md:pb-8"><Outlet /></main>
        <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 md:hidden">
          {NAV.filter((item) => ['/faculty','/faculty/students','/faculty/assessments','/faculty/modules'].includes(item.path)).map(({label,path,icon:Icon}) => <Link key={path} to={path} onClick={() => setMobileMenuOpen(false)} className={`flex flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[9px] font-bold ${active?.path === path ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}`}><Icon className="h-[18px] w-[18px]" />{label}</Link>)}
        </nav>
      </div>
    </div>
  );
}
