import { motion } from 'framer-motion';
import { ArrowRight, Play, Shield, Zap, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const avatars = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=80&h=80&fit=crop&crop=face',
];

const scheduleRows = [
  { emoji: '🏋️', name: 'CrossFit Elite', time: '7:00 AM', status: 'Full', statusColor: 'bg-rose-100 text-rose-600' },
  { emoji: '🧘', name: 'Morning Yoga', time: '8:30 AM', status: 'Open', statusColor: 'bg-emerald-100 text-emerald-600' },
  { emoji: '🚴', name: 'Spin Class', time: '10:00 AM', status: 'Open', statusColor: 'bg-emerald-100 text-emerald-600' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900 overflow-hidden flex flex-col">
      {/* ── Decorative rotating circle borders ── */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="absolute w-[700px] h-[700px] rounded-full border border-violet-200/10"
          style={{ animation: 'spin 40s linear infinite' }}
        />
        <div
          className="absolute w-[900px] h-[900px] rounded-full border border-violet-200/5"
          style={{ animation: 'spin 60s linear infinite reverse' }}
        />
        <div
          className="absolute w-[1100px] h-[1100px] rounded-full border border-violet-200/[0.03]"
          style={{ animation: 'spin 80s linear infinite' }}
        />
      </div>

      {/* ── Floating dots ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* violet dots */}
        <div className="absolute top-[18%] left-[10%] w-2.5 h-2.5 rounded-full bg-violet-400/40" style={{ animation: 'float 6s ease-in-out infinite' }} />
        <div className="absolute top-[55%] left-[6%] w-1.5 h-1.5 rounded-full bg-violet-300/30" style={{ animation: 'float 8s ease-in-out infinite 1s' }} />
        <div className="absolute top-[30%] right-[8%] w-2 h-2 rounded-full bg-violet-400/35" style={{ animation: 'float 7s ease-in-out infinite 0.5s' }} />
        {/* orange dots */}
        <div className="absolute top-[12%] right-[20%] w-3 h-3 rounded-full bg-orange-400/40" style={{ animation: 'float 5s ease-in-out infinite 2s' }} />
        <div className="absolute bottom-[25%] left-[15%] w-2 h-2 rounded-full bg-orange-300/30" style={{ animation: 'float 9s ease-in-out infinite 0.8s' }} />
        <div className="absolute bottom-[15%] right-[12%] w-1.5 h-1.5 rounded-full bg-orange-400/35" style={{ animation: 'float 6.5s ease-in-out infinite 1.5s' }} />
      </div>

      {/* ── Pulsing orbs ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl" style={{ animation: 'pulse 4s ease-in-out infinite' }} />
        <div className="absolute top-1/3 -right-48 w-[500px] h-[500px] rounded-full bg-indigo-600/15 blur-3xl" style={{ animation: 'pulse 6s ease-in-out infinite 1s' }} />
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 rounded-full bg-violet-500/10 blur-3xl" style={{ animation: 'pulse 5s ease-in-out infinite 2s' }} />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-80px)]">

            {/* ── Left: content ── */}
            <motion.div
              className="flex flex-col items-start"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge */}
              <motion.div variants={itemVariants} className="mb-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-slate-200 text-sm font-medium backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Trusted by 300+ Fitness Studios
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={itemVariants}
                className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-6"
              >
                Train Smarter,
                <br />
                <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-violet-300 bg-clip-text text-transparent">
                  Manage
                </span>
                <br />
                Effortlessly
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-slate-300/90 text-lg lg:text-xl leading-relaxed mb-8 max-w-lg"
              >
                The all-in-one platform for fitness studios. Scheduling, member management, check-ins, and analytics — built for coaches who'd rather train than do admin.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
                <Link to="/signup">
                  <Button variant="primary" size="lg" className="gap-2 shadow-[0_8px_30px_rgba(99,102,241,0.4)]">
                    Start Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="lg"
                  className="gap-2 text-slate-200 hover:text-white hover:bg-white/10 border border-white/15"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/15 border border-white/20">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </span>
                  Watch Demo
                </Button>
              </motion.div>

              {/* Social proof */}
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="flex -space-x-2.5">
                  {avatars.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Studio owner ${i + 1}`}
                      className="w-9 h-9 rounded-full border-2 border-slate-900 object-cover"
                    />
                  ))}
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                    ))}
                    <span className="text-white font-semibold text-sm ml-1">4.9/5</span>
                  </div>
                  <p className="text-slate-400 text-xs">from 150+ reviews</p>
                </div>
              </motion.div>
            </motion.div>

            {/* ── Right: mock dashboard (lg+) ── */}
            <motion.div
              className="hidden lg:flex justify-center items-center relative"
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Glow behind card */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[420px] h-[420px] rounded-full bg-violet-600/25 blur-[80px]" />
              </div>

              {/* Dashboard card */}
              <div className="relative w-full max-w-[480px] rounded-2xl bg-slate-900/80 border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden">
                {/* Browser chrome */}
                <div className="flex items-center gap-3 px-4 py-3 border-b border-white/8 bg-slate-950/60">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-400/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="px-4 py-1 rounded-md bg-slate-800/80 border border-white/8 text-slate-400 text-xs font-mono">
                      app.fitforge.com/dashboard
                    </div>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="p-5">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <p className="text-slate-400 text-xs mb-0.5">Thursday, April 24</p>
                      <h3 className="text-white font-semibold text-lg">Good morning, Coach 👋</h3>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shadow-lg">
                      JD
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {[
                      { label: 'Active Members', value: '245', color: 'from-violet-500/20 to-indigo-500/10', border: 'border-violet-500/20', text: 'text-violet-300' },
                      { label: 'Classes Today', value: '12', color: 'from-orange-500/20 to-amber-500/10', border: 'border-orange-500/20', text: 'text-orange-300' },
                      { label: 'Revenue', value: '$2.4k', color: 'from-emerald-500/20 to-teal-500/10', border: 'border-emerald-500/20', text: 'text-emerald-300' },
                    ].map((stat) => (
                      <div key={stat.label} className={`rounded-xl bg-gradient-to-br ${stat.color} border ${stat.border} p-3`}>
                        <p className={`font-bold text-xl ${stat.text}`}>{stat.value}</p>
                        <p className="text-slate-500 text-[10px] leading-tight mt-0.5">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Schedule */}
                  <div className="rounded-xl bg-slate-800/50 border border-white/6 overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-white/6">
                      <p className="text-slate-300 text-xs font-medium tracking-wide uppercase">Today's Schedule</p>
                    </div>
                    <div className="divide-y divide-white/5">
                      {scheduleRows.map((row) => (
                        <div key={row.name} className="flex items-center justify-between px-4 py-2.5">
                          <div className="flex items-center gap-2.5">
                            <span className="text-base">{row.emoji}</span>
                            <div>
                              <p className="text-white text-xs font-medium">{row.name}</p>
                              <p className="text-slate-500 text-[10px]">{row.time}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${row.statusColor}`}>
                            {row.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card: 98% Uptime */}
              <motion.div
                className="absolute -left-10 top-1/4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/12 shadow-xl backdrop-blur-md"
                style={{ animation: 'float 6s ease-in-out infinite' }}
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">98% Uptime</p>
                  <p className="text-slate-500 text-[10px]">Always available</p>
                </div>
              </motion.div>

              {/* Floating card: Live Check-in */}
              <motion.div
                className="absolute -right-8 bottom-1/4 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/12 shadow-xl backdrop-blur-md"
                style={{ animation: 'float 7s ease-in-out infinite 1.5s' }}
              >
                <div className="w-8 h-8 rounded-lg bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-white text-xs font-semibold">Live Check-in</p>
                  <p className="text-slate-500 text-[10px]">Real-time tracking</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Wave divider ── */}
      <div className="relative z-10 w-full leading-none">
        <svg viewBox="0 0 1440 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
          <path
            d="M0,36 C240,72 480,0 720,36 C960,72 1200,0 1440,36 L1440,72 L0,72 Z"
            fill="white"
          />
        </svg>
      </div>

      {/* ── Keyframes injected via style tag ── */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
      `}</style>
    </section>
  );
}
