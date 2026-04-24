import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

const perks = [
  'Free 14-day trial',
  'No credit card needed',
  'Cancel anytime',
];

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-br from-violet-600 via-indigo-600 to-violet-700 overflow-hidden">
      {/* ── Decorative animated blurred orbs ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Violet orb */}
        <motion.div
          className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-violet-400/30 blur-[100px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Orange orb */}
        <motion.div
          className="absolute -bottom-32 -right-32 w-[560px] h-[560px] rounded-full bg-orange-400/25 blur-[120px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
        {/* Center shimmer */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* ── Badge ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-white text-sm font-medium backdrop-blur-sm mb-8"
        >
          <Sparkles className="w-4 h-4 text-orange-300" />
          14-day free trial, no credit card required
        </motion.div>

        {/* ── Headline ── */}
        <motion.h2
          className="font-display text-4xl lg:text-6xl font-bold text-white leading-tight mb-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Ready to Transform
          <br />
          <span className="bg-gradient-to-r from-orange-300 via-amber-300 to-orange-200 bg-clip-text text-transparent">
            Your Studio?
          </span>
        </motion.h2>

        {/* ── Subtitle ── */}
        <motion.p
          className="text-violet-100 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          Join hundreds of fitness studios already using FitForge to save time, grow revenue, and deliver a better member experience.
        </motion.p>

        {/* ── CTAs ── */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/signup">
            <Button
              variant="primary"
              size="lg"
              className="bg-white! text-violet-700! from-white! to-white! hover:from-white! hover:to-white! hover:text-violet-800! shadow-[0_8px_30px_rgba(0,0,0,0.2)]! hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]!"
            >
              Start Your Free Trial
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="lg"
            className="text-white! hover:text-white! hover:bg-white/15! border border-white/30"
          >
            Schedule a Demo
          </Button>
        </motion.div>

        {/* ── Perks ── */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {perks.map((perk) => (
            <div key={perk} className="flex items-center gap-2 text-violet-100 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {perk}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
