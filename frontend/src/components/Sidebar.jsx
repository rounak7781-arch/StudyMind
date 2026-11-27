import { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  FileText,
  BrainCircuit,
  HelpCircle,
  CalendarCheck,
  NotebookPen,
  BarChart3,
  Settings,
  GraduationCap,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const NAV_ITEMS = [
  { label: 'Dashboard',          to: '/dashboard',  icon: LayoutDashboard },
  { label: 'AI Assistant',       to: '/assistant',  icon: Bot },
  { label: 'Note Summarizer',    to: '/summarizer', icon: FileText },
  { label: 'Quiz Generator',     to: '/quiz',       icon: BrainCircuit },
  { label: 'Question Generator', to: '/questions',  icon: HelpCircle },
  { label: 'Study Planner',      to: '/planner',    icon: CalendarCheck },
  { label: 'My Notes',           to: '/notes',      icon: NotebookPen },
  { label: 'Analytics',          to: '/analytics',  icon: BarChart3 },
  { label: 'Profile & Settings', to: '/profile',    icon: Settings },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [navigate]);

  // Prevent body scroll when mobile overlay is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  const isDark = theme === 'dark';

  // Shared sidebar content ────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div className="flex flex-col h-full">

      {/* ── Brand ── */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/10">
        <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.2} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold leading-none text-white tracking-wide truncate">
            StudyMind AI
          </p>
          <p className="text-[10px] leading-none mt-1 text-white/50 tracking-widest uppercase">
            Learn smarter
          </p>
        </div>
        {/* Close button — mobile only */}
        <button
          onClick={() => setMobileOpen(false)}
          className="ml-auto lg:hidden p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5 scrollbar-thin scrollbar-thumb-white/10">
        {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              [
                'group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-brand-500/20 text-brand-300 shadow-sm'
                  : 'text-white/60 hover:bg-white/8 hover:text-white/90',
              ].join(' ')
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={[
                    'flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-brand-500 shadow-md shadow-brand-500/40'
                      : 'bg-white/5 group-hover:bg-white/10',
                  ].join(' ')}
                >
                  <Icon
                    className={[
                      'w-4 h-4 transition-colors duration-200',
                      isActive ? 'text-white' : 'text-white/60 group-hover:text-white/90',
                    ].join(' ')}
                    strokeWidth={2}
                  />
                </span>
                <span className="flex-1 truncate">{label}</span>
                {isActive && (
                  <ChevronRight className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ── Bottom section ── */}
      <div className="px-3 py-4 space-y-2 border-t border-white/10">

        {/* Dark / Light toggle */}
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:bg-white/8 hover:text-white/90 transition-all duration-200 group"
          aria-label="Toggle colour scheme"
        >
          <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 group-hover:bg-white/10 transition-all duration-200">
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" strokeWidth={2} />
            ) : (
              <Moon className="w-4 h-4 text-white/60 group-hover:text-white/90" strokeWidth={2} />
            )}
          </span>
          <span>{isDark ? 'Light mode' : 'Dark mode'}</span>
        </button>

        {/* User row + logout */}
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
          {/* Avatar */}
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName ?? 'User avatar'}
              className="flex-shrink-0 w-8 h-8 rounded-full object-cover ring-2 ring-brand-500/40"
            />
          ) : (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-brand-500/40">
              {(user?.displayName ?? user?.email ?? 'U').charAt(0).toUpperCase()}
            </div>
          )}

          {/* Name / email */}
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-white/90 leading-none truncate">
              {user?.displayName ?? 'Student'}
            </p>
            {user?.email && (
              <p className="text-[10px] text-white/40 mt-0.5 truncate">{user.email}</p>
            )}
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex-shrink-0 p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            aria-label="Log out"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ── Mobile hamburger trigger (shown outside sidebar) ── */}
      <button
        onClick={() => setMobileOpen(true)}
        className={[
          'fixed top-4 left-4 z-40 p-2 rounded-xl shadow-lg lg:hidden',
          'backdrop-blur-md bg-white/10 dark:bg-slate-800/80 border border-white/20',
          'text-slate-700 dark:text-white transition-all duration-200 hover:scale-105',
        ].join(' ')}
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ── Mobile overlay backdrop ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile sidebar (slide-in) ── */}
      <aside
        className={[
          'fixed inset-y-0 left-0 z-50 w-64 lg:hidden',
          'transform transition-transform duration-300 ease-in-out',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
        aria-label="Sidebar navigation"
      >
        <div className="h-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 backdrop-blur-xl border-r border-white/10 shadow-2xl">
          <SidebarContent />
        </div>
      </aside>

      {/* ── Desktop sidebar (always visible) ── */}
      <aside
        className="hidden lg:flex flex-col w-64 flex-shrink-0 min-h-screen sticky top-0"
        aria-label="Sidebar navigation"
      >
        {/* Glassmorphism panel */}
        <div className="flex flex-col h-full bg-gradient-to-b from-slate-900/95 via-slate-900 to-slate-950 dark:from-slate-900/95 dark:via-slate-900 dark:to-slate-950 backdrop-blur-xl border-r border-white/10 shadow-xl shadow-black/20">
          <SidebarContent />
        </div>
      </aside>
    </>
  );
}
