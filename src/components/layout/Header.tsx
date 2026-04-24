import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Only render on landing page
  if (location.pathname !== '/') return null;

  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-glass border-b border-slate-200/60 shadow-cool'
            : 'bg-transparent border-b border-transparent',
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-lg shadow-cool select-none">
              ⚡
            </span>
            <span className="font-semibold text-lg tracking-tight font-display text-slate-900">
              Fit<span className="text-violet-600">Forge</span>
            </span>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(link.href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={cn(
                  'relative px-3 py-1.5 text-sm font-medium text-slate-600',
                  'transition-colors duration-200 hover:text-violet-700',
                  'after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5',
                  'after:rounded-full after:bg-violet-500',
                  'after:scale-x-0 after:origin-left after:transition-transform after:duration-200',
                  'hover:after:scale-x-100',
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* ── Desktop CTA ── */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link to="/app">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link to="/app">
              <Button variant="primary" size="sm">
                Start Free Trial
              </Button>
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-violet-700 hover:bg-violet-50 transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ── Mobile overlay menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm md:hidden"
            />

            {/* Slide-down panel */}
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed top-16 inset-x-0 z-50 md:hidden bg-glass border-b border-slate-200/60 shadow-cool-lg px-4 pb-6 pt-4"
            >
              <nav className="flex flex-col gap-1 mb-5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileOpen(false);
                      document.getElementById(link.href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:text-violet-700 hover:bg-violet-50 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex flex-col gap-2.5">
                <Link to="/app" onClick={() => setMobileOpen(false)}>
                  <Button variant="ghost" size="md" className="w-full justify-center">
                    Log in
                  </Button>
                </Link>
                <Link to="/app" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="md" className="w-full justify-center">
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
