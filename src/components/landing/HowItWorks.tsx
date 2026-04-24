import { motion } from 'framer-motion';
import { UserPlus, Users, CalendarCheck, Sparkles } from 'lucide-react';

interface Step {
  number: string;
  icon: React.ElementType;
  title: string;
  description: string;
  cardBg: string;
  iconBg: string;
  iconColor: string;
  numberColor: string;
  borderColor: string;
}

const steps: Step[] = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Set Up Your Studio',
    description: 'Add your classes, rooms, instructors, and pricing in minutes. No technical knowledge required.',
    cardBg: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    numberColor: 'text-violet-200',
    borderColor: 'border-violet-100',
  },
  {
    number: '02',
    icon: Users,
    title: 'Import Your Members',
    description: 'Bulk import or add members one by one with their membership details, contact info, and history.',
    cardBg: 'bg-orange-50',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-500',
    numberColor: 'text-orange-200',
    borderColor: 'border-orange-100',
  },
  {
    number: '03',
    icon: CalendarCheck,
    title: 'Start Scheduling',
    description: 'Create your weekly class schedule. Members book online or walk in. Capacity is managed automatically.',
    cardBg: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    numberColor: 'text-emerald-200',
    borderColor: 'border-emerald-100',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Track & Grow',
    description: 'Monitor attendance, revenue, and retention. Make data-driven decisions to scale your studio.',
    cardBg: 'bg-sky-50',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    numberColor: 'text-sky-200',
    borderColor: 'border-sky-100',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* ── Section header ── */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-violet-600 text-sm font-semibold tracking-widest uppercase mb-3">
            How It Works
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Ready to Go in
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Four Easy Steps
            </span>
          </h2>
          <p className="mt-5 text-slate-500 text-lg max-w-xl mx-auto leading-relaxed">
            From setup to your first check-in, most studios are live within the hour.
          </p>
        </motion.div>

        {/* ── Steps grid ── */}
        <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px">
            <div className="w-full h-full bg-gradient-to-r from-violet-200 via-orange-200 to-sky-200 rounded-full" />
            {/* Dots on line */}
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-slate-300"
                style={{ left: `${(idx + 1) * 25}%`, transform: 'translate(-50%, -50%)' }}
              />
            ))}
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`relative flex flex-col items-center text-center p-7 rounded-2xl ${step.cardBg} border ${step.borderColor} transition-all duration-300 hover:shadow-lg`}
              >
                {/* Step number (decorative) */}
                <span className={`absolute top-4 right-5 font-display text-5xl font-bold ${step.numberColor} select-none leading-none`}>
                  {step.number}
                </span>

                {/* Icon */}
                <div className={`relative z-10 w-14 h-14 rounded-xl ${step.iconBg} flex items-center justify-center mb-5 shadow-sm`}>
                  <Icon className={`w-7 h-7 ${step.iconColor}`} />
                </div>

                {/* Text */}
                <h3 className="text-slate-800 font-semibold text-lg mb-2.5">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
