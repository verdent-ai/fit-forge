import { motion } from 'framer-motion';
import {
  Calendar,
  Users,
  CheckSquare,
  CreditCard,
  BarChart3,
  Bell,
  Smartphone,
  Shield,
} from 'lucide-react';

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
  gradientFrom: string;
  gradientTo: string;
}

const features: Feature[] = [
  {
    icon: Calendar,
    title: 'Class Scheduling',
    description: 'Drag-and-drop weekly schedule builder. Set recurring classes, manage rooms, and handle capacity effortlessly.',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    gradientFrom: 'from-violet-500',
    gradientTo: 'to-indigo-500',
  },
  {
    icon: Users,
    title: 'Member Management',
    description: 'Complete member profiles, membership tiers, attendance history, and communication tools in one place.',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-500',
    gradientFrom: 'from-orange-500',
    gradientTo: 'to-amber-400',
  },
  {
    icon: CheckSquare,
    title: 'Smart Check-in',
    description: 'QR code or tap-to-check-in for every class. Real-time attendance tracking with instant notifications.',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-400',
  },
  {
    icon: CreditCard,
    title: 'Payment Tracking',
    description: 'Collect membership fees and drop-in payments seamlessly. Automated invoicing and revenue dashboards.',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    gradientFrom: 'from-sky-500',
    gradientTo: 'to-blue-400',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Attendance trends, revenue charts, member retention rates — all the data you need to grow your studio.',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    gradientFrom: 'from-amber-500',
    gradientTo: 'to-orange-400',
  },
  {
    icon: Bell,
    title: 'Auto Reminders',
    description: 'Automatic class reminders, membership expiry alerts, and renewal nudges keep your members engaged.',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-500',
    gradientFrom: 'from-rose-500',
    gradientTo: 'to-pink-400',
  },
  {
    icon: Smartphone,
    title: 'Mobile Ready',
    description: 'Fully responsive on any device. Coaches can check schedules and attendance right from their phone.',
    iconBg: 'bg-indigo-100',
    iconColor: 'text-indigo-600',
    gradientFrom: 'from-indigo-500',
    gradientTo: 'to-violet-400',
  },
  {
    icon: Shield,
    title: 'Data Security',
    description: 'Encrypted storage, secure backups, member privacy controls, and full GDPR compliance built in.',
    iconBg: 'bg-teal-100',
    iconColor: 'text-teal-600',
    gradientFrom: 'from-teal-500',
    gradientTo: 'to-emerald-400',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-white">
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
            Features
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
            Everything Your Studio
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-indigo-500 bg-clip-text text-transparent">
              Needs to Thrive
            </span>
          </h2>
          <p className="mt-5 text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Stop juggling multiple tools. FitForge brings every part of your studio into one clean, intuitive platform.
          </p>
        </motion.div>

        {/* ── Feature cards grid ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative flex flex-col p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-slate-200 transition-all duration-300 overflow-hidden cursor-default"
              >
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>

                {/* Text */}
                <h3 className="text-slate-800 font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1">{feature.description}</p>

                {/* Bottom accent line */}
                <div
                  className={`absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r ${feature.gradientFrom} ${feature.gradientTo} group-hover:w-full transition-all duration-500 ease-out`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
