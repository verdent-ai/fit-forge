import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Calendar,
  Users,
  CheckSquare,
  Settings,
  LogOut,
  ChevronLeft,
  Bell,
  Menu,
  X,
  Search,
} from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { cn } from '@/utils/cn';

/* ── Nav items ── */
const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/app', end: true },
  { icon: Calendar,        label: 'Schedule',  to: '/app/schedule' },
  { icon: Users,           label: 'Members',   to: '/app/members' },
  { icon: CheckSquare,     label: 'Check-in',  to: '/app/checkin' },
  { icon: Settings,        label: 'Settings',  to: '/app/settings' },
];

/* ── Sidebar widths ── */
const EXPANDED_W = 260;
const COLLAPSED_W = 72;

/* ─────────────────────────────────────────────────────────────── */
/*  Sub-components                                                  */
/* ─────────────────────────────────────────────────────────────── */

function SidebarNav({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav className="flex-1 flex flex-col gap-1 px-2 py-4 overflow-y-auto">
      {navItems.map(({ icon: Icon, label, to, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
              isActive
                ? 'bg-violet-50 text-violet-700 shadow-sm'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700',
            )
          }
        >
          {({ isActive }) => (
            <>
              <Icon
                size={19}
                className={cn(
                  'shrink-0 transition-colors duration-200',
                  isActive ? 'text-violet-600' : 'text-slate-400 group-hover:text-slate-600',
                )}
              />
              <AnimatePresence initial={false}>
                {!collapsed && (
                  <motion.span
                    key="label"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: 'auto' }}
                    exit={{ opacity: 0, width: 0 }}
                    transition={{ duration: 0.18, ease: 'easeInOut' }}
                    className="text-sm font-medium overflow-hidden whitespace-nowrap"
                  >
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/*  Desktop sidebar                                                 */
/* ─────────────────────────────────────────────────────────────── */

function DesktopSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? COLLAPSED_W : EXPANDED_W }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="hidden lg:flex flex-col shrink-0 bg-white border-r border-slate-200 shadow-cool overflow-hidden"
      style={{ width: EXPANDED_W }}
    >
      {/* Top: logo + collapse toggle */}
      <div
        className={cn(
          'flex items-center h-16 shrink-0 border-b border-slate-100',
          collapsed ? 'justify-center px-2' : 'justify-between px-4',
        )}
      >
        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              key="logo-full"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden"
            >
              <Link to="/" className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-base shadow-cool select-none">
                  ⚡
                </span>
                <span className="font-semibold text-base tracking-tight font-display text-slate-900 whitespace-nowrap">
                  Fit<span className="text-violet-600">Forge</span>
                </span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {collapsed && (
          <Link to="/">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-base shadow-cool select-none">
              ⚡
            </span>
          </Link>
        )}

        <button
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed((c) => !c)}
          className={cn(
            'p-1.5 rounded-lg text-slate-400 hover:text-violet-700 hover:bg-violet-50 transition-all duration-200',
            collapsed && 'mt-2 self-center',
          )}
        >
          <motion.div
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <ChevronLeft size={18} />
          </motion.div>
        </button>
      </div>

      {/* Nav links */}
      <SidebarNav collapsed={collapsed} />

      {/* Bottom: back to site */}
      <div className="px-2 pb-4 border-t border-slate-100 pt-3">
        <Link
          to="/"
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500',
            'hover:bg-slate-50 hover:text-slate-700 transition-all duration-200 group',
          )}
        >
          <LogOut size={19} className="shrink-0 text-slate-400 group-hover:text-slate-600 transition-colors duration-200" />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.span
                key="back-label"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.18, ease: 'easeInOut' }}
                className="text-sm font-medium overflow-hidden whitespace-nowrap"
              >
                Back to Site
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
      </div>
    </motion.aside>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/*  Mobile sidebar (overlay)                                        */
/* ─────────────────────────────────────────────────────────────── */

function MobileSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="mob-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          />

          {/* Slide-in drawer */}
          <motion.aside
            key="mob-drawer"
            initial={{ x: -EXPANDED_W }}
            animate={{ x: 0 }}
            exit={{ x: -EXPANDED_W }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ width: EXPANDED_W }}
            className="fixed top-0 left-0 bottom-0 z-50 bg-white border-r border-slate-200 shadow-cool-xl flex flex-col lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between h-16 px-4 border-b border-slate-100 shrink-0">
              <Link to="/" className="flex items-center gap-2.5" onClick={onClose}>
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-base shadow-cool select-none">
                  ⚡
                </span>
                <span className="font-semibold text-base tracking-tight font-display text-slate-900">
                  Fit<span className="text-violet-600">Forge</span>
                </span>
              </Link>
              <button
                aria-label="Close menu"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-violet-700 hover:bg-violet-50 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav */}
            <SidebarNav collapsed={false} onNavigate={onClose} />

            {/* Bottom */}
            <div className="px-2 pb-4 border-t border-slate-100 pt-3">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors group"
              >
                <LogOut size={19} className="shrink-0 text-slate-400 group-hover:text-slate-600" />
                <span className="text-sm font-medium">Back to Site</span>
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/*  Top bar                                                         */
/* ─────────────────────────────────────────────────────────────── */

function TopBar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header className="h-16 shrink-0 bg-white border-b border-slate-200 shadow-cool flex items-center px-4 sm:px-6 gap-4">
      {/* Left: mobile menu + search */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <button
          aria-label="Open menu"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition-colors shrink-0"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:block w-full max-w-xs">
          <Input
            icon={<Search size={15} />}
            placeholder="Search members, classes..."
            aria-label="Search"
          />
        </div>
      </div>

      {/* Right: notifications + avatar */}
      <div className="flex items-center gap-4 shrink-0">
        {/* Bell with notification dot */}
        <button
          aria-label="Notifications"
          className="relative p-2 rounded-xl text-slate-500 hover:text-violet-700 hover:bg-violet-50 transition-colors"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* Admin avatar */}
        <div className="flex items-center gap-2.5">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=80&h=80&fit=crop&crop=face"
            alt="Coach Alex"
            className="w-9 h-9 rounded-full object-cover ring-2 ring-violet-200 shrink-0"
          />
          <div className="hidden sm:block leading-tight">
            <p className="text-sm font-semibold text-slate-800">Coach Alex</p>
            <p className="text-xs text-slate-400">Owner</p>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────────── */
/*  AppLayout                                                       */
/* ─────────────────────────────────────────────────────────────── */

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Desktop sidebar */}
      <DesktopSidebar />

      {/* Mobile sidebar */}
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Right column: top bar + main */}
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar onMenuClick={() => setMobileOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
