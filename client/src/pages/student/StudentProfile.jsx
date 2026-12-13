import React from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Calendar,
  GraduationCap,
  Building2,
  BookOpen,
  Award,
  TrendingUp,
  Trophy,
  Flame,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card';
import Badge from '../../components/Badge';

function ProfileField({ label, value, icon: Icon }) {
  return (
    <div className="p-3.5 rounded-xl bg-surface-light/70 dark:bg-slate-800/70 border border-border flex items-start gap-3">
      {Icon && (
        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary-light flex items-center justify-center shrink-0 mt-0.5">
          <Icon className="w-4 h-4" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-text-dim">{label}</p>
        <p className="text-sm font-semibold text-text-heading mt-0.5 break-words">
          {value || 'Not specified'}
        </p>
      </div>
    </div>
  );
}

export default function StudentProfile() {
  const { user } = useAuth();
  const profile = user?.profile || {};

  const readinessScore = Math.round(Number(profile.overall_skill_score ?? 0));
  const totalPoints = profile.total_points ?? 0;
  const completedModules = profile.completed_modules_count ?? 0;
  const streakDays = profile.current_streak_days ?? 0;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Profile Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary/25 via-surface-card to-accent-blue/15 border border-primary/20 p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary text-white font-black text-2xl flex items-center justify-center shadow-lg shadow-primary/30 shrink-0">
              {user?.full_name?.charAt(0)?.toUpperCase() || 'S'}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl font-black text-text-heading tracking-tight">
                  {user?.full_name || 'Student Profile'}
                </h1>
                <Badge variant="blue" size="sm">
                  {user?.student_id || profile.student_id || 'STUDENT'}
                </Badge>
              </div>
              <p className="text-xs sm:text-sm text-text-muted">
                {profile.college || 'Student Skill Development Platform'}
                {profile.course ? ` • ${profile.course}` : ''}
                {profile.semester ? ` • Semester ${profile.semester}` : ''}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/student"
              className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-md shadow-primary/25 transition-all flex items-center gap-2"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/student/modules"
              className="px-4 py-2.5 rounded-xl bg-surface-light hover:bg-surface-lighter text-text text-xs font-semibold border border-border transition-all flex items-center gap-2"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Modules</span>
            </Link>
            <Link
              to="/student/progress"
              className="px-4 py-2.5 rounded-xl bg-surface-light hover:bg-surface-lighter text-text text-xs font-semibold border border-border transition-all flex items-center gap-2"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PDF Transcript</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted font-medium">Readiness Score</span>
            <TrendingUp className="w-4 h-4 text-primary-light" />
          </div>
          <p className="text-2xl font-black text-text-heading mt-2">{readinessScore}%</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted font-medium">Skill Points</span>
            <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="text-2xl font-black text-text-heading mt-2">{totalPoints}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted font-medium">Completed Modules</span>
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-text-heading mt-2">{completedModules}</p>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-muted font-medium">Active Streak</span>
            <Flame className="w-4 h-4 text-rose-600 dark:text-rose-400" />
          </div>
          <p className="text-2xl font-black text-text-heading mt-2">{streakDays} days</p>
        </Card>
      </div>

      {/* Personal & Academic Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-bold text-text-heading mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ProfileField label="Full Name" value={user?.full_name} icon={User} />
            <ProfileField label="Email Address" value={user?.email} icon={Mail} />
            <ProfileField label="Mobile Number" value={profile.mobile} icon={Phone} />
            <ProfileField label="Date of Birth" value={profile.dob} icon={Calendar} />
            <ProfileField label="Gender" value={profile.gender} icon={User} />
            <ProfileField
              label="Account Status"
              value={user?.is_active !== false ? 'Active' : 'Inactive'}
              icon={Award}
            />
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-bold text-text-heading mb-4">Academic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ProfileField
              label="Student ID / USN"
              value={user?.student_id || profile.student_id}
              icon={Award}
            />
            <ProfileField label="College / Institute" value={profile.college} icon={Building2} />
            <ProfileField label="Course" value={profile.course || profile.branch} icon={GraduationCap} />
            <ProfileField
              label="Class / Semester"
              value={profile.semester ? `Semester ${profile.semester}` : null}
              icon={BookOpen}
            />
            <ProfileField label="Academic Year" value={profile.academic_year} icon={Calendar} />
            <ProfileField label="Expected Passing Year" value={profile.passing_year} icon={Calendar} />
          </div>
        </Card>
      </div>
    </div>
  );
}
