import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BookOpen, CheckCircle2, Clock3, Flame, Lightbulb,
  Sparkles, Target, TrendingUp, Trophy, Zap
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Spinner from '../../components/Spinner';

const STUDENT_MODULES = [
  { name: 'Quantitative Aptitude', icon: '÷', tone: 'violet' },
  { name: 'Logical Reasoning', icon: '◇', tone: 'mint' },
  { name: 'Verbal Ability', icon: 'Aa', tone: 'peach' },
  { name: 'GK & Current Affairs', icon: '◎', tone: 'blue' },
  { name: 'English Listening & Communication', icon: '♫', tone: 'mint' },
  { name: 'Non-Verbal Reasoning', icon: '▦', tone: 'peach' },
  { name: 'Reading & Writing Skills', icon: '✎', tone: 'violet' },
  { name: 'Indian Constitution & Polity', icon: '⚖', tone: 'blue' },
  { name: 'Indian History & Culture', icon: '⌂', tone: 'mint' },
];

const toPercent = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));

export default function StudentDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [progressSummary, setProgressSummary] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [recentBadges, setRecentBadges] = useState([]);
  const [diagnosticStatus, setDiagnosticStatus] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchDashboardData = async () => {
      setLoading(true);
      const [progRes, recRes, badgeRes, assessRes] = await Promise.allSettled([
        api.get('/progress/summary'),
        api.get('/recommendations'),
        api.get('/achievements/badges'),
        api.get('/assessments'),
      ]);
      if (!active) return;
      if (progRes.status === 'fulfilled' && progRes.value.data?.success) setProgressSummary(progRes.value.data.data);
      if (recRes.status === 'fulfilled' && recRes.value.data?.success) setRecommendations(recRes.value.data.data);
      if (badgeRes.status === 'fulfilled' && badgeRes.value.data?.success) {
        setRecentBadges((badgeRes.value.data.data.badges || []).filter((badge) => badge.is_earned).slice(0, 4));
      }
      if (assessRes.status === 'fulfilled' && assessRes.value.data?.success) {
        setDiagnosticStatus((assessRes.value.data.data || []).find((item) => item.type === 'diagnostic') || null);
      }
      setLoading(false);
    };
    fetchDashboardData();
    return () => { active = false; };
  }, []);

  const skillScores = progressSummary?.latest_assessment?.skill_wise_scores || {};
  const modules = useMemo(() => STUDENT_MODULES.map((module) => {
    const match = Object.entries(skillScores).find(([key]) =>
      key.toLowerCase().replace(/[-_]/g, ' ').includes(module.name.toLowerCase()) ||
      module.name.toLowerCase().includes(key.toLowerCase().replace(/[-_]/g, ' '))
    );
    return { ...module, progress: match ? toPercent(match[1]) : null };
  }), [skillScores]);

  if (loading) {
    return <div className="py-24 flex justify-center"><Spinner size="lg" label="Loading your learning dashboard..." /></div>;
  }

  const profile = progressSummary?.profile || {};
  const overallScore = toPercent(profile.overall_skill_score);
  const points = Number(profile.total_points || 0);
  const completedModules = Number(progressSummary?.completed_modules_count ?? profile.completed_modules_count ?? 0);
  const totalModules = Number(progressSummary?.total_modules_published || STUDENT_MODULES.length);
  const streak = Number(profile.current_streak ?? profile.streak_days ?? profile.learning_streak ?? 0);
  const nextModule = recommendations?.prioritized_modules?.[0];
  const weeklyActivity = progressSummary?.weekly_activity || progressSummary?.weekly_progress || [];

  return (
    <div className="mx-auto max-w-7xl space-y-6 sm:space-y-7">
      <section className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-r from-[#5142c7] via-[#6954df] to-[#9270ed] px-6 py-7 text-white shadow-lg shadow-primary/10 sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border-[22px] border-white/10" />
        <div className="pointer-events-none absolute right-14 top-10 h-36 w-36 rounded-full border border-white/15" />
        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white/90">
              <Sparkles className="h-3.5 w-3.5" /> YOUR LEARNING JOURNEY
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Ready to level up, {user?.full_name?.split(' ')[0] || 'Learner'}?</h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-white/80">Build practical skills, strengthen your confidence, and make progress one lesson at a time.</p>
            <Link to={nextModule ? `/student/modules/${nextModule.id}` : '/student/modules'} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#5546c9] shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-50">
              Continue learning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border-[10px] border-white/15 bg-white/10 md:flex">
            <CheckCircle2 className="h-16 w-16 text-white" strokeWidth={1.5} />
          </div>
        </div>
      </section>

      {diagnosticStatus && !diagnosticStatus.student_attempt && (
        <section className="flex flex-col gap-4 rounded-2xl border border-amber-300/60 bg-amber-50 p-4 dark:bg-amber-950/20 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"><Target className="h-5 w-5" /></span>
            <div><h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">Your baseline assessment is waiting</h2><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Complete it to help personalize your learning recommendations.</p></div>
          </div>
          <Link to={`/student/assessments/${diagnosticStatus.id}/take`} className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-600">Start assessment <ArrowRight className="h-4 w-4" /></Link>
        </section>
      )}

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {[
          { label: 'Overall skill score', value: `${overallScore}%`, icon: TrendingUp, dot: 'bg-violet-500', note: 'Based on your assessments' },
          { label: 'Learning streak', value: `${streak} days`, icon: Flame, dot: 'bg-amber-500', note: 'Keep your momentum going' },
          { label: 'Skill points', value: points.toLocaleString(), icon: Zap, dot: 'bg-emerald-500', note: 'Earn points as you learn' },
          { label: 'Modules completed', value: `${completedModules}/${totalModules}`, icon: BookOpen, dot: 'bg-sky-500', note: 'Your learning progress' },
        ].map(({ label, value, icon: Icon, dot, note }) => (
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
          <div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary-light">YOUR LEARNING PATH</p><h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white sm:text-xl">Explore your skills</h2></div>
          <Link to="/student/modules" className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary-light hover:underline">View all <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {modules.slice(0, 3).map((module) => (
            <Link key={module.name} to="/student/modules" className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-md dark:border-slate-700 dark:bg-slate-800 sm:p-5">
              <div className={`flex h-16 items-center justify-center rounded-xl text-3xl font-extrabold ${module.tone === 'violet' ? 'bg-violet-100 text-violet-600 dark:bg-violet-950/50' : module.tone === 'mint' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40' : module.tone === 'peach' ? 'bg-orange-100 text-orange-600 dark:bg-orange-950/40' : 'bg-sky-100 text-sky-600 dark:bg-sky-950/40'}`}>{module.icon}</div>
              <h3 className="mt-3 min-h-10 text-sm font-bold text-slate-900 dark:text-white">{module.name}</h3>
              <div className="mt-3 flex items-center justify-between text-[11px]"><span className="text-slate-500 dark:text-slate-400">{module.progress === null ? 'Start learning' : 'Assessment score'}</span><b className="text-slate-700 dark:text-slate-200">{module.progress === null ? '—' : `${module.progress}%`}</b></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all" style={{ width: `${module.progress ?? 0}%` }} /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800 lg:col-span-2">
          <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-light">YOUR ACTIVITY</p><h2 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">Weekly performance</h2></div><TrendingUp className="h-5 w-5 text-primary-light" /></div>
          {weeklyActivity.length > 0 ? (
            <div className="mt-6 flex h-40 items-end justify-around gap-2 border-b border-slate-100 px-2 dark:border-slate-700">
              {weeklyActivity.slice(0, 7).map((item, index) => {
                const amount = Number(item.minutes ?? item.completed ?? item.count ?? item.value ?? 0);
                const max = Math.max(...weeklyActivity.map((entry) => Number(entry.minutes ?? entry.completed ?? entry.count ?? entry.value ?? 0)), 1);
                return <div key={item.day || item.label || index} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="w-full max-w-8 rounded-t-lg bg-violet-200 transition-all dark:bg-violet-900/70" style={{ height: `${Math.max(6, amount / max * 100)}%` }} /><span className="pb-2 text-[10px] text-slate-500 dark:text-slate-400">{item.day || item.label || ['M','T','W','T','F','S','S'][index]}</span></div>;
              })}
            </div>
          ) : <div className="mt-5 flex h-40 items-center justify-center rounded-xl bg-slate-50 px-5 text-center dark:bg-slate-900/50"><div><BookOpen className="mx-auto h-7 w-7 text-violet-400" /><p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">Your weekly activity will appear here</p><p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Complete a lesson or assessment to start building your activity history.</p></div></div>}
        </article>

        <article className="flex flex-col justify-between rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-indigo-100 p-5 dark:border-violet-900 dark:from-violet-950/50 dark:to-indigo-950/40">
          <div><div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white"><Lightbulb className="h-5 w-5" /></span><span className="text-sm font-extrabold text-violet-950 dark:text-violet-100">AI Skills Lab</span></div><p className="mt-5 text-sm font-bold text-slate-900 dark:text-white">{nextModule ? 'Recommended next step' : 'Personalized practice'}</p><p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">{nextModule ? `Strengthen your skills with ${nextModule.title}.` : 'Explore focused practice and assessments to discover where you can improve.'}</p></div>
          <Link to={nextModule ? `/student/modules/${nextModule.id}` : '/student/assessments'} className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-violet-700">Start practice <ArrowRight className="h-4 w-4" /></Link>
        </article>
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-4 flex items-center justify-between"><div className="flex items-center gap-2"><Trophy className="h-5 w-5 text-amber-500" /><h2 className="text-base font-extrabold text-slate-900 dark:text-white">Recent achievements</h2></div><Link to="/student/achievements" className="text-xs font-semibold text-primary-light hover:underline">View all</Link></div>
        {recentBadges.length ? <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{recentBadges.map((badge) => <div key={badge.id} className="rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-900/50"><span className="text-2xl">{badge.icon || '🏅'}</span><p className="mt-1 truncate text-xs font-bold text-slate-800 dark:text-slate-100">{badge.title}</p><p className="mt-1 text-[10px] font-semibold text-amber-600">+{badge.points || 0} points</p></div>)}</div> : <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">Complete learning modules and assessments to earn your first achievement.</p>}
      </section>
    </div>
  );
}
