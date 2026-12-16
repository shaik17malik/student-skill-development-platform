import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Award, Compass, BarChart2, Trophy, Users,
  FolderKanban, FileText, UserCheck, User, Activity, Sliders, Keyboard,
  Bell, Menu, X, ChevronLeft, ChevronRight, LogOut, CheckCheck, Sun, Moon,
  Search, Sparkles, Settings, Target, Lightbulb, ArrowRight, ShieldCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';
import FacultyWorkspaceLayout from './FacultyWorkspaceLayout';

// ─── Shared class helpers ────────────────────────────────────────────────────
const sidebar =
  'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700/60';
const topbar =
  'bg-white/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-700/60 backdrop-blur-md';
const navActive =
  'bg-indigo-600 text-white shadow-md shadow-indigo-600/20';
const navInactive =
  'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800';
const cardBg =
  'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/60';
const textHeading = 'text-slate-900 dark:text-slate-100';
const textMuted   = 'text-slate-700 dark:text-slate-300';
const textDim     = 'text-slate-600 dark:text-slate-400';
const inputBg     = 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700';
const dropdownBg  = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700';

export default function DashboardLayout({ title = 'Dashboard' }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen]   = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen]     = useState(false);
  const [notifications, setNotifications]     = useState([]);
  const [unreadCount, setUnreadCount]         = useState(0);

  const profileRef     = useRef(null);
  const notificationRef = useRef(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target))
        setProfileMenuOpen(false);
      if (notificationRef.current && !notificationRef.current.contains(e.target))
        setNotificationOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      if (res.data?.success) {
        setNotifications(res.data.data.items || []);
        setUnreadCount(res.data.data.unread_count || 0);
      }
    } catch (_) {}
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, [location.pathname]);

  const markAllNotificationsRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    } catch (_) {}
  };

  const markSingleNotificationRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch (_) {}
  };

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setShortcutsOpen(false);
        setNotificationOpen(false);
        setProfileMenuOpen(false);
        return;
      }
      const tag = e.target.tagName?.toLowerCase();
      if (['input','textarea','select'].includes(tag) || e.target.isContentEditable) return;
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
        e.preventDefault();
        setShortcutsOpen((prev) => !prev);
        return;
      }

      const key = e.key.toUpperCase();
      const shortcuts = user?.role === 'admin' ? {
        D: { path: '/admin',              name: 'Admin Dashboard' },
        U: { path: '/admin/users',        name: 'User Directory' },
        E: { path: '/admin/assessments',   name: 'Assessment Management' },
        A: { path: '/admin/assignments',  name: 'Student Allocation' },
        M: { path: '/admin/modules',      name: 'Modules & Categories' },
        P: { path: '/admin/analytics',    name: 'Platform Analytics' },
        L: { path: '/admin/audit-logs',   name: 'Audit Logs' },
        S: { path: '/admin/settings',     name: 'Platform Settings' },
      } : user?.role === 'student' ? {
        D: { path: '/student',                    name: 'Student Dashboard' },
        P: { path: '/student/profile',            name: 'Student Profile' },
        M: { path: '/student/modules',            name: 'Soft-Skill Modules' },
        A: { path: '/student/assessments',        name: 'Skill Assessments' },
        L: { path: '/student/learning-path',      name: 'Personalized Path' },
        R: { path: '/student/progress',           name: 'Progress & PDF Reports' },
        H: { path: '/student/achievements',       name: 'Achievements & Ranks' },
      } : {};
      if (shortcuts[key]) {
        e.preventDefault();
        const target = shortcuts[key];
        if (location.pathname !== target.path) {
          navigate(target.path);
          toast.success(`[${key}] ${target.name}`, {
            id: `nav-shortcut-${key}`, duration: 1800, icon: '⚡',
          });
        }
      };
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [user, location.pathname, navigate]);

  // Nav items
  const getNavItems = () => {
    if (!user) return [];
    if (user.role === 'admin') return [
      { label: 'Admin Dashboard',     path: '/admin',             icon: LayoutDashboard, shortcut: 'D' },
      { label: 'User Directory',      path: '/admin/users',       icon: Users,           shortcut: 'U' },
      { label: 'Assessments',         path: '/admin/assessments',  icon: Award,            shortcut: 'E' },
      { label: 'Student Allocation',  path: '/admin/assignments', icon: UserCheck,       shortcut: 'A' },
      { label: 'Modules & Categories',path: '/admin/modules',     icon: FolderKanban,     shortcut: 'M' },
      { label: 'Platform Analytics',  path: '/admin/analytics',   icon: Activity,         shortcut: 'P' },
      { label: 'Audit Logs',          path: '/admin/audit-logs',  icon: FileText,         shortcut: 'L' },
      { label: 'Platform Settings',   path: '/admin/settings',    icon: Sliders,          shortcut: 'S' },
    ];
    return [
      { label: 'Student Dashboard',    path: '/student',               icon: LayoutDashboard, shortcut: 'D' },
      { label: 'Student Profile',      path: '/student/profile',       icon: User,            shortcut: 'P' },
      { label: 'Soft-Skill Modules',   path: '/student/modules',       icon: BookOpen,        shortcut: 'M' },
      { label: 'Skill Assessments',    path: '/student/assessments',   icon: Award,           shortcut: 'A' },
      { label: 'Personalized Path',    path: '/student/learning-path', icon: Compass,         shortcut: 'L' },
      { label: 'Progress & PDF Reports',path:'/student/progress',      icon: BarChart2,       shortcut: 'R' },
      { label: 'Achievements & Ranks', path: '/student/achievements',  icon: Trophy,          shortcut: 'H' },
    ];
  };

  const navItems = getNavItems();
  const handleLogout = async () => { await logout(); navigate('/login'); };

  if (user?.role === 'student') {
    return (
      <StudentWorkspaceLayout
        user={user}
        theme={theme}
        toggleTheme={toggleTheme}
        handleLogout={handleLogout}
        notifications={notifications}
        unreadCount={unreadCount}
        notificationOpen={notificationOpen}
        setNotificationOpen={setNotificationOpen}
        markAllNotificationsRead={markAllNotificationsRead}
        markSingleNotificationRead={markSingleNotificationRead}
      />
    );
  }

  if (user?.role === 'faculty') {
    return (
      <FacultyWorkspaceLayout
        user={user}
        theme={theme}
        toggleTheme={toggleTheme}
        handleLogout={handleLogout}
      />
    );
  }

  if (user?.role === 'admin') {
    return (
      <AdminWorkspaceLayout
        user={user}
        theme={theme}
        toggleTheme={toggleTheme}
        handleLogout={handleLogout}
        notifications={notifications}
        unreadCount={unreadCount}
        notificationOpen={notificationOpen}
        setNotificationOpen={setNotificationOpen}
        markAllNotificationsRead={markAllNotificationsRead}
        markSingleNotificationRead={markSingleNotificationRead}
      />
    );
  }

  // ──────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-200">

      {/* ── Desktop Sidebar ─────────────────────────────────────── */}
      <aside className={`hidden md:flex flex-col border-r ${sidebar} transition-all duration-300 z-30 sticky top-0 h-screen ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>

        {/* Brand (non-redirecting so clicking keeps user on the active portal) */}
        <div className="h-16 border-b border-slate-200 dark:border-slate-700/60 flex items-center justify-between px-4">
          <div className="flex items-center gap-3 overflow-hidden select-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center font-black text-white text-sm shadow-lg shadow-indigo-600/30 shrink-0">
              SSDP
            </div>
            {!sidebarCollapsed && (
              <div className="truncate">
                <span className={`font-bold text-sm block leading-none ${textHeading}`}>SSDP Portal</span>
                <span className={`text-[10px] uppercase tracking-wider font-semibold ${textDim}`}>
                  {user?.role} view
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className={`p-1 rounded-lg ${textMuted} hover:bg-slate-100 dark:hover:bg-slate-800 transition-all`}
          >
            {sidebarCollapsed
              ? <ChevronRight className="w-4 h-4" />
              : <ChevronLeft  className="w-4 h-4" />}
          </button>
        </div>

        {/* Nav list */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (item.path !== `/${user?.role}` && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all group ${isActive ? navActive : navInactive}`}
                title={sidebarCollapsed ? (item.shortcut ? `${item.label} [${item.shortcut}]` : item.label) : undefined}
              >
                <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-600 dark:text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'}`} />
                {!sidebarCollapsed && (
                  <>
                    <span className="truncate flex-1">{item.label}</span>
                    {item.shortcut && (
                      <kbd className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border transition-colors ${
                        isActive
                          ? 'bg-white/20 border-white/30 text-white'
                          : 'bg-slate-100 dark:bg-slate-700 text-indigo-500 dark:text-indigo-400 border-slate-200 dark:border-slate-600 group-hover:border-indigo-400'
                      }`}>
                        {item.shortcut}
                      </kbd>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </div>

        {/* User card */}
        {!sidebarCollapsed ? (
          <div className="p-3 border-t border-slate-200 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold text-xs flex items-center justify-center border border-indigo-200 dark:border-indigo-700/50">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <div className="truncate flex-1">
                <p className={`text-xs font-bold truncate ${textHeading}`}>{user?.full_name}</p>
                <p className={`text-[10px] font-semibold truncate ${textDim}`}>{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-1.5 rounded-lg bg-white dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/20 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-red-700 dark:hover:text-red-400 transition-all border border-slate-300 dark:border-slate-600"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div className="p-3 border-t border-slate-200 dark:border-slate-700/60 flex justify-center">
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>

      {/* ── Mobile Drawer ─────────────────────────────────────────── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className={`relative w-72 max-w-[80vw] ${sidebar} border-r h-full flex flex-col z-10 p-4`}>
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700/60 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center font-black text-white text-sm">
                  SSDP
                </div>
                <span className={`font-bold text-sm ${textHeading}`}>Student Skill Platform</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className={`p-1.5 ${textMuted} rounded-lg`}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all ${isActive ? navActive : navInactive}`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="flex-1">{item.label}</span>
                    {item.shortcut && (
                      <kbd className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border ${
                        isActive
                          ? 'bg-white/20 border-white/30 text-white'
                          : 'bg-slate-100 dark:bg-slate-700 text-indigo-500 dark:text-indigo-400 border-slate-200 dark:border-slate-600'
                      }`}>
                        {item.shortcut}
                      </kbd>
                    )}
                  </Link>
                );
              })}
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700/60">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Content ──────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className={`h-16 border-b ${topbar} sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6`}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`md:hidden p-2 rounded-xl ${textMuted} hover:bg-slate-100 dark:hover:bg-slate-800 transition-all`}
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className={`text-base sm:text-lg font-bold truncate ${textHeading}`}>{title}</h1>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">

            {/* ── Theme Toggle ── */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-xl ${textMuted} hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all`}
              aria-label="Toggle theme"
            >
              {theme === 'dark'
                ? <Sun  className="w-5 h-5" />
                : <Moon className="w-5 h-5" />}
            </button>

            {/* Notification Bell */}
            <div className="relative" ref={notificationRef}>
              <button
                onClick={() => setNotificationOpen(!notificationOpen)}
                className={`p-2 rounded-xl ${textMuted} hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all relative`}
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notificationOpen && (
                <div className={`absolute right-0 mt-2 w-80 sm:w-96 ${dropdownBg} border rounded-2xl shadow-2xl p-4 z-50`}>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700 mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`font-bold text-sm ${textHeading}`}>Notifications</span>
                      {unreadCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-xs text-indigo-500 dark:text-indigo-400 hover:underline flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <p className={`text-xs ${textMuted} text-center py-6`}>No notifications at this time.</p>
                    ) : (
                      notifications.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => !item.is_read && markSingleNotificationRead(item.id)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${
                            item.is_read
                              ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-70'
                              : 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-700/50'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className={`text-xs font-semibold ${textHeading}`}>{item.title}</h4>
                            {!item.is_read && <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0 mt-1" />}
                          </div>
                          <p className={`text-xs ${textMuted} mt-1 leading-relaxed`}>{item.message}</p>
                          <span className={`text-[10px] ${textDim} block mt-1.5`}>
                            {item.created_at ? new Date(item.created_at).toLocaleDateString() : 'Recent'}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile pill */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 font-bold text-xs flex items-center justify-center border border-indigo-200 dark:border-indigo-700/50">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className={`text-xs font-semibold leading-tight truncate max-w-[120px] ${textHeading}`}>
                    {user?.full_name}
                  </p>
                  <p className={`text-[10px] uppercase tracking-wider font-semibold ${textDim}`}>
                    {user?.role}
                  </p>
                </div>
              </button>

              {profileMenuOpen && (
                <div className={`absolute right-0 mt-2 w-56 ${dropdownBg} border rounded-2xl shadow-2xl p-2 z-50`}>
                  <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-700 mb-1">
                    <p className={`text-xs font-semibold truncate ${textHeading}`}>{user?.full_name}</p>
                    <p className={`text-[10px] truncate ${textDim}`}>{user?.email}</p>
                    {user?.student_id && (
                      <p className="text-[10px] text-indigo-500 dark:text-indigo-400 font-mono mt-0.5">
                        ID: {user.student_id}
                      </p>
                    )}
                  </div>
                  <Link
                    to={user?.role === 'admin' ? '/admin' : '/student/profile'}
                    onClick={() => setProfileMenuOpen(false)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium ${textMuted} hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-all text-left mb-1`}
                  >
                    <User className="w-4 h-4" />
                    <span>{user?.role === 'admin' ? 'Admin Dashboard' : 'Student Profile'}</span>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      {/* ── Keyboard Shortcuts Modal ──────────────────────────────── */}
      {shortcutsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/70 backdrop-blur-md"
          onClick={() => setShortcutsOpen(false)}
        >
          <div
            className={`${cardBg} rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden p-6 relative`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 flex items-center justify-center border border-indigo-200 dark:border-indigo-700/50">
                  <Keyboard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-base font-bold flex items-center gap-2 ${textHeading}`}>
                    Keyboard Shortcuts
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50">
                      Active
                    </span>
                  </h3>
                  <p className={`text-xs ${textMuted}`}>Instant single-key navigation across your platform</p>
                </div>
              </div>
              <button
                onClick={() => setShortcutsOpen(false)}
                className={`p-1.5 rounded-lg ${textMuted} hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
              {(user?.role === 'admin' ? [
                { key: 'D', name: 'Admin Dashboard',     path: '/admin',             desc: 'System overview & KPIs' },
                { key: 'U', name: 'User Directory',      path: '/admin/users',       desc: 'Users, roles & status' },
                { key: 'E', name: 'Assessment Management', path: '/admin/assessments', desc: 'Create and publish assessments' },
                { key: 'A', name: 'Student Allocation',  path: '/admin/assignments', desc: 'Faculty mentorship pairing' },
                { key: 'M', name: 'Modules & Categories',path: '/admin/modules',     desc: 'Curriculum organization' },
                { key: 'P', name: 'Platform Analytics',  path: '/admin/analytics',   desc: 'Platform telemetry & trends' },
                { key: 'L', name: 'Audit Logs',          path: '/admin/audit-logs',  desc: 'Security & action history' },
                { key: 'S', name: 'Platform Settings',   path: '/admin/settings',    desc: 'Scoring weights & controls' },
              ] : [
                { key: 'D', name: 'Student Dashboard',    path: '/student',               desc: 'Home workspace & KPIs' },
                { key: 'P', name: 'Student Profile',      path: '/student/profile',       desc: 'Personal & academic details' },
                { key: 'M', name: 'Soft-Skill Modules',   path: '/student/modules',       desc: '12 tracks, 24+ courses' },
                { key: 'A', name: 'Skill Assessments',    path: '/student/assessments',   desc: 'Diagnostic & evaluations' },
                { key: 'L', name: 'Personalized Path',    path: '/student/learning-path', desc: 'Diagnostic skill roadmap' },
                { key: 'R', name: 'Progress & PDF Reports',path:'/student/progress',      desc: 'Analytics & certificate download' },
                { key: 'H', name: 'Achievements & Ranks', path: '/student/achievements',  desc: 'Badges & leaderboards' },
              ]).map((item) => (
                <button
                  key={item.key}
                  onClick={() => { setShortcutsOpen(false); navigate(item.path); }}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 border border-slate-200 dark:border-slate-600 hover:border-indigo-300 dark:hover:border-indigo-600 transition-all text-left group"
                >
                  <div className="min-w-0 pr-2">
                    <span className={`block text-xs font-semibold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 truncate ${textHeading}`}>
                      {item.name}
                    </span>
                    <span className={`block text-[10px] truncate ${textDim}`}>{item.desc}</span>
                  </div>
                  <kbd className="px-2.5 py-1 text-xs font-mono font-bold bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-700/50 rounded-lg shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                    {item.key}
                  </kbd>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className={`flex items-center gap-1.5 ${textDim}`}>
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-slate-700 text-indigo-500 dark:text-indigo-400 rounded border border-slate-200 dark:border-slate-600">?</kbd>
                Press anytime to open this helper
              </span>
              <span className={`flex items-center gap-1.5 ${textDim}`}>
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-slate-100 dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600">Esc</kbd>
                to close
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


const STUDENT_WORKSPACE_NAV = [
  { label: 'Dashboard', path: '/student', icon: LayoutDashboard },
  { label: 'Learning', path: '/student/modules', icon: BookOpen },
  { label: 'Assessments', path: '/student/assessments', icon: Award },
  { label: 'AI Skills Lab', path: '/student/learning-path', icon: Sparkles },
  { label: 'Leaderboard', path: '/student/achievements', icon: Trophy },
  { label: 'My Progress', path: '/student/progress', icon: BarChart2 },
  { label: 'Settings', path: '/student/profile', icon: Settings },
];

function StudentWorkspaceLayout({
  user, theme, toggleTheme, handleLogout, notifications, unreadCount,
  notificationOpen, setNotificationOpen, markAllNotificationsRead,
  markSingleNotificationRead,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  const activeItem = STUDENT_WORKSPACE_NAV.find((item) =>
    item.path === '/student'
      ? location.pathname === '/student'
      : location.pathname === item.path || location.pathname.startsWith(item.path + '/')
  );
  const pageTitle = activeItem?.label === 'Dashboard' ? 'Overview' : (activeItem?.label || 'Overview');

  const submitSearch = (event) => {
    event.preventDefault();
    const value = search.trim();
    if (!value) return;
    navigate(`/student/modules?search=${encodeURIComponent(value)}`);
    setMobileMenuOpen(false);
  };

  const navLinkClass = (active) =>
    `flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold transition-all duration-200 ${
      active
        ? 'bg-violet-100 text-violet-800 shadow-sm dark:bg-violet-950/60 dark:text-violet-200'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen bg-[#f6f7fc] text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:flex">
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-slate-200 bg-white px-4 py-5 shadow-xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 md:sticky md:top-0 md:h-screen md:translate-x-0 md:shadow-none ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center justify-between px-1">
          <Link to="/student" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-500 text-lg font-black text-white shadow-md shadow-violet-500/25">◆</span>
            <span>
              <span className="block text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">SkillSpace</span>
              <span className="mt-0.5 block text-[9px] font-bold tracking-[0.18em] text-slate-400">STUDENT WORKSPACE</span>
            </span>
          </Link>
          <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mb-3 flex items-center justify-between px-2 text-[10px] font-bold tracking-[0.16em] text-slate-400">
          <span>WORKSPACE</span><ChevronLeft className="h-3.5 w-3.5" />
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Student workspace">
          {STUDENT_WORKSPACE_NAV.slice(0, 6).map(({ label, path, icon: Icon }) => {
            const active = path === '/student'
              ? location.pathname === path
              : location.pathname === path || location.pathname.startsWith(path + '/');
            return (
              <Link key={path} to={path} onClick={() => setMobileMenuOpen(false)} className={navLinkClass(active)}>
                <Icon className={`h-[18px] w-[18px] ${active ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}`} />
                <span className="flex-1">{label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />}
              </Link>
            );
          })}
          {STUDENT_WORKSPACE_NAV.slice(6).map(({ label, path, icon: Icon }) => {
            const active = location.pathname === path || location.pathname.startsWith(path + '/');
            return (
              <Link key={path} to={path} onClick={() => setMobileMenuOpen(false)} className={navLinkClass(active)}>
                <Icon className={`h-[18px] w-[18px] ${active ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}`} />
                <span className="flex-1">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-5 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-4 dark:border-violet-900/50 dark:from-violet-950/50 dark:to-indigo-950/40">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white"><Lightbulb className="h-4 w-4" /></div>
          <p className="text-xs font-extrabold text-violet-950 dark:text-violet-100">Your potential starts here.</p>
          <p className="mt-1 text-[11px] leading-4 text-violet-700/80 dark:text-violet-200/70">Small steps today. Stronger skills tomorrow.</p>
          <Link to="/student/modules" onClick={() => setMobileMenuOpen(false)} className="mt-3 inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-2 text-[11px] font-bold text-white transition hover:bg-violet-700">
            Explore skills <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 px-1 pt-4 dark:border-slate-800">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-extrabold text-violet-700 dark:bg-violet-900/50 dark:text-violet-200">{user?.full_name?.charAt(0) || 'S'}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold text-slate-800 dark:text-slate-100">{user?.full_name}</span><span className="block truncate text-[10px] text-slate-500 dark:text-slate-400">Student account</span></span>
          <button type="button" onClick={handleLogout} title="Sign out" className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"><LogOut className="h-4 w-4" /></button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation" className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"><Menu className="h-5 w-5" /></button>
            <div className="min-w-0">
              <p className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:block">Workspace</p>
              <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:mt-0.5 sm:text-xl">{pageTitle}</h1>
            </div>
          </div>

          <form onSubmit={submitSearch} className="hidden w-full max-w-[340px] flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 focus-within:border-violet-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-100 dark:border-slate-700 dark:bg-slate-800 dark:focus-within:border-violet-700 dark:focus-within:ring-violet-950/40 sm:flex">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search topics..." aria-label="Search learning topics" className="w-full min-w-0 bg-transparent text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-100" />
            <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] font-bold text-slate-400 dark:border-slate-600 dark:bg-slate-700">↵</kbd>
          </form>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800">
              {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
            <div className="relative">
              <button type="button" onClick={() => setNotificationOpen(!notificationOpen)} aria-label="Notifications" className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800">
                <Bell className="h-[18px] w-[18px]" />
                {unreadCount > 0 && <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">{unreadCount > 9 ? '9+' : unreadCount}</span>}
              </button>
              {notificationOpen && (
                <div className="absolute right-0 mt-2 w-[min(90vw,360px)] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-800">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-700">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">Notifications</span>
                    {unreadCount > 0 && <button type="button" onClick={markAllNotificationsRead} className="text-[10px] font-bold text-violet-700 hover:underline dark:text-violet-300">Mark all read</button>}
                  </div>
                  <div className="max-h-64 space-y-2 overflow-y-auto">
                    {notifications.length === 0 ? <p className="py-5 text-center text-xs text-slate-500">You are all caught up.</p> : notifications.map((item) => (
                      <button type="button" key={item.id} onClick={() => !item.is_read && markSingleNotificationRead(item.id)} className="block w-full rounded-xl bg-slate-50 p-3 text-left hover:bg-violet-50 dark:bg-slate-900 dark:hover:bg-violet-950/40">
                        <span className="flex items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">{item.title}{!item.is_read && <span className="h-2 w-2 rounded-full bg-violet-500" />}</span>
                        <span className="mt-1 block text-[11px] leading-4 text-slate-600 dark:text-slate-300">{item.message}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button type="button" onClick={() => navigate('/student/profile')} title="Open student profile" className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-violet-200 bg-violet-100 text-xs font-extrabold text-violet-700 transition hover:ring-4 hover:ring-violet-100 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-200 dark:hover:ring-violet-950">{user?.full_name?.charAt(0) || 'S'}</button>
          </div>
        </header>

        <main className="min-h-[calc(100vh-76px)] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 md:pb-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 md:hidden" aria-label="Quick student navigation">
        {[
          { label: 'Home', path: '/student', icon: LayoutDashboard },
          { label: 'Learning', path: '/student/modules', icon: BookOpen },
          { label: 'Assessments', path: '/student/assessments', icon: Award },
          { label: 'Progress', path: '/student/progress', icon: BarChart2 },
        ].map(({ label, path, icon: Icon }) => {
          const active = path === '/student' ? location.pathname === path : location.pathname.startsWith(path);
          return <Link key={path} to={path} className={`flex flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[9px] font-bold ${active ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}`}><Icon className="h-[18px] w-[18px]" />{label}</Link>;
        })}
      </nav>
    </div>
  );
}


const ADMIN_WORKSPACE_NAV = [
  { label: 'Overview', path: '/admin', icon: LayoutDashboard },
  { label: 'User Directory', path: '/admin/users', icon: Users },
  { label: 'Assessments', path: '/admin/assessments', icon: Award },
  { label: 'Student Allocation', path: '/admin/assignments', icon: UserCheck },
  { label: 'Modules & Categories', path: '/admin/modules', icon: FolderKanban },
  { label: 'Platform Analytics', path: '/admin/analytics', icon: Activity },
  { label: 'Audit Logs', path: '/admin/audit-logs', icon: FileText },
  { label: 'Platform Settings', path: '/admin/settings', icon: Sliders },
];

function AdminWorkspaceLayout({
  user, theme, toggleTheme, handleLogout, notifications, unreadCount,
  notificationOpen, setNotificationOpen, markAllNotificationsRead,
  markSingleNotificationRead,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  const activeItem = ADMIN_WORKSPACE_NAV.find((item) =>
    item.path === '/admin'
      ? location.pathname === '/admin'
      : location.pathname === item.path || location.pathname.startsWith(item.path + '/')
  );
  const pageTitle = activeItem?.label || 'Overview';
  const filteredNav = ADMIN_WORKSPACE_NAV.filter((item) =>
    item.label.toLowerCase().includes(search.trim().toLowerCase())
  );

  const navLinkClass = (active) =>
    `flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold transition-all duration-200 ${
      active
        ? 'bg-violet-100 text-violet-800 shadow-sm dark:bg-violet-950/60 dark:text-violet-200'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`;

  return (
    <div className="min-h-screen bg-[#f6f7fc] text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:flex">
      {mobileMenuOpen && (
        <button type="button" aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-slate-200 bg-white px-4 py-5 shadow-xl transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 md:sticky md:top-0 md:h-screen md:translate-x-0 md:shadow-none ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center justify-between px-1">
          <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-indigo-600 text-lg font-black text-white shadow-md shadow-violet-500/25">◆</span>
            <span>
              <span className="block text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">SkillSpace</span>
              <span className="mt-0.5 block text-[9px] font-bold tracking-[0.18em] text-slate-400">ADMIN WORKSPACE</span>
            </span>
          </Link>
          <button type="button" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
        </div>

        <div className="mb-3 flex items-center justify-between px-2 text-[10px] font-bold tracking-[0.16em] text-slate-400">
          <span>ADMINISTRATION</span><ShieldCheck className="h-3.5 w-3.5" />
        </div>
        <div className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Filter admin tools..." aria-label="Filter admin navigation" className="w-full min-w-0 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-100" />
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Admin workspace">
          {filteredNav.map(({ label, path, icon: Icon }) => {
            const active = path === '/admin' ? location.pathname === path : location.pathname === path || location.pathname.startsWith(path + '/');
            return (
              <Link key={path} to={path} onClick={() => setMobileMenuOpen(false)} className={navLinkClass(active)}>
                <Icon className={`h-[18px] w-[18px] ${active ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}`} />
                <span className="flex-1">{label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />}
              </Link>
            );
          })}
          {filteredNav.length === 0 && <p className="px-3 py-4 text-xs text-slate-500">No admin tools match that search.</p>}
        </nav>

        <div className="mt-5 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-50 p-4 dark:border-violet-900/50 dark:from-violet-950/50 dark:to-indigo-950/40">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-violet-700 text-white"><ShieldCheck className="h-4 w-4" /></div>
          <p className="text-xs font-extrabold text-violet-950 dark:text-violet-100">Platform control centre</p>
          <p className="mt-1 text-[11px] leading-4 text-violet-700/80 dark:text-violet-200/70">Review learning content, students and platform activity from one place.</p>
          <Link to="/admin/analytics" onClick={() => setMobileMenuOpen(false)} className="mt-3 inline-flex items-center gap-1 rounded-lg bg-violet-700 px-3 py-2 text-[11px] font-bold text-white transition hover:bg-violet-800">View analytics <ArrowRight className="h-3 w-3" /></Link>
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 px-1 pt-4 dark:border-slate-800">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-extrabold text-violet-700 dark:bg-violet-900/50 dark:text-violet-200">{user?.full_name?.charAt(0) || 'A'}</span>
          <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold text-slate-800 dark:text-slate-100">{user?.full_name}</span><span className="block truncate text-[10px] text-slate-500 dark:text-slate-400">Administrator</span></span>
          <button type="button" onClick={handleLogout} title="Sign out" className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"><LogOut className="h-4 w-4" /></button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation" className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"><Menu className="h-5 w-5" /></button>
            <div className="min-w-0"><p className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:block">Administration</p><h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:mt-0.5 sm:text-xl">{pageTitle}</h1></div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button type="button" onClick={toggleTheme} aria-label="Toggle color theme" title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} className="rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800">
              {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
            <div className="relative">
              <button type="button" onClick={() => setNotificationOpen(!notificationOpen)} aria-label="Notifications" className="relative rounded-xl p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800">
                <Bell className="h-[18px] w-[18px]" />
                {unreadCount > 0 && <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">{unreadCount > 9 ? '9+' : unreadCount}</span>}
              </button>
              {notificationOpen && (
                <div className="absolute right-0 mt-2 w-[min(90vw,360px)] rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-800">
                  <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-700">
                    <span className="text-sm font-extrabold text-slate-900 dark:text-white">Notifications</span>
                    {unreadCount > 0 && <button type="button" onClick={markAllNotificationsRead} className="text-[10px] font-bold text-violet-700 hover:underline dark:text-violet-300">Mark all read</button>}
                  </div>
                  <div className="max-h-64 space-y-2 overflow-y-auto">
                    {notifications.length === 0 ? <p className="py-5 text-center text-xs text-slate-500">You are all caught up.</p> : notifications.map((item) => (
                      <button type="button" key={item.id} onClick={() => !item.is_read && markSingleNotificationRead(item.id)} className="block w-full rounded-xl bg-slate-50 p-3 text-left hover:bg-violet-50 dark:bg-slate-900 dark:hover:bg-violet-950/40">
                        <span className="flex items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-100">{item.title}{!item.is_read && <span className="h-2 w-2 rounded-full bg-violet-500" />}</span>
                        <span className="mt-1 block text-[11px] leading-4 text-slate-600 dark:text-slate-300">{item.message}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button type="button" onClick={() => navigate('/admin')} title="Admin overview" className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-violet-200 bg-violet-100 text-xs font-extrabold text-violet-700 transition hover:ring-4 hover:ring-violet-100 dark:border-violet-800 dark:bg-violet-950 dark:text-violet-200 dark:hover:ring-violet-950">{user?.full_name?.charAt(0) || 'A'}</button>
          </div>
        </header>

        <main className="min-h-[calc(100vh-76px)] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 md:pb-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/95 md:hidden" aria-label="Quick admin navigation">
        {[
          { label: 'Home', path: '/admin', icon: LayoutDashboard },
          { label: 'Users', path: '/admin/users', icon: Users },
          { label: 'Assessments', path: '/admin/assessments', icon: Award },
          { label: 'Modules', path: '/admin/modules', icon: FolderKanban },
        ].map(({ label, path, icon: Icon }) => {
          const active = path === '/admin' ? location.pathname === path : location.pathname.startsWith(path);
          return <Link key={path} to={path} className={`flex flex-col items-center gap-1 rounded-xl px-1 py-1.5 text-[9px] font-bold ${active ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}`}><Icon className="h-[18px] w-[18px]" />{label}</Link>;
        })}
      </nav>
    </div>
  );
}
