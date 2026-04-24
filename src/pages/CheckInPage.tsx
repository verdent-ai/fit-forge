import { motion } from 'framer-motion';
import { UserCheck, Calendar, Dumbbell, TrendingUp, CheckSquare } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { todayCheckIns, weeklyAttendance } from '@/data/mockData';

// ─── Animation helpers ────────────────────────────────────────────────────────

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.07, duration: 0.3, ease: 'easeOut' },
  }),
};

// ─── Derived stats ────────────────────────────────────────────────────────────

const classCheckIns = todayCheckIns.filter((c) => c.type === 'class').length;
const openGymCheckIns = todayCheckIns.filter((c) => c.type === 'open-gym').length;

const maxTotal = Math.max(
  ...weeklyAttendance.map((d) => d.classes + d.openGym)
);

// ─── Stat card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  iconBg: string;
}

function StatCard({ label, value, icon, iconBg }: StatCardProps) {
  return (
    <Card>
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
          {icon}
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
          <p className="text-xs text-slate-500 mt-0.5">{label}</p>
        </div>
      </div>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CheckInPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Check-in</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Track member attendance and class participation
        </p>
      </div>

      {/* Quick Check-in Card */}
      <Card>
        <div className="flex flex-col items-center gap-5 py-4">
          {/* Big circular button */}
          <motion.button
            className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600
                       flex items-center justify-center
                       shadow-[0_8px_32px_0_rgba(99,102,241,0.4)]
                       focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300"
            whileHover={{ scale: 1.07, boxShadow: '0 12px 40px 0 rgba(99,102,241,0.55)' }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <CheckSquare size={48} className="text-white" />
          </motion.button>

          <p className="text-sm font-medium text-slate-600">Tap to Check-in</p>

          {/* QR / name input */}
          <div className="w-full max-w-sm">
            <Input placeholder="Enter member name or scan QR code..." />
          </div>
        </div>
      </Card>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Today's Check-ins"
          value={todayCheckIns.length}
          iconBg="bg-violet-100"
          icon={<UserCheck size={22} className="text-violet-600" />}
        />
        <StatCard
          label="Class Attendance"
          value={classCheckIns}
          iconBg="bg-emerald-100"
          icon={<Calendar size={22} className="text-emerald-600" />}
        />
        <StatCard
          label="Open Gym"
          value={openGymCheckIns}
          iconBg="bg-orange-100"
          icon={<Dumbbell size={22} className="text-orange-600" />}
        />
        <StatCard
          label="Avg. Daily"
          value="42"
          iconBg="bg-sky-100"
          icon={<TrendingUp size={22} className="text-sky-600" />}
        />
      </div>

      {/* Bottom two cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Activity */}
        <Card>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-slate-800">Today's Activity</h2>
            <Badge variant="success">Live</Badge>
          </div>

          <div className="space-y-3">
            {todayCheckIns.map((record, i) => (
              <motion.div
                key={record.id}
                custom={i}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                className="flex items-center gap-3"
              >
                {/* Avatar */}
                <img
                  src={record.memberAvatar}
                  alt={record.memberName}
                  className="w-9 h-9 rounded-full object-cover shrink-0"
                />

                {/* Name + class */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">
                    {record.memberName}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {record.type === 'open-gym' ? 'Open Gym' : record.className}
                  </p>
                </div>

                {/* Time */}
                <p className="text-xs text-slate-400 shrink-0">{record.checkInTime}</p>

                {/* Type badge */}
                <Badge variant={record.type === 'class' ? 'violet' : 'info'}>
                  {record.type === 'class' ? 'Class' : 'Open Gym'}
                </Badge>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Weekly Overview */}
        <Card>
          <h2 className="text-base font-semibold text-slate-800 mb-1">Weekly Overview</h2>
          <p className="text-xs text-slate-400 mb-5">Classes and open gym check-ins by day</p>

          <div className="flex items-end gap-2 h-40">
            {weeklyAttendance.map((day) => {
              const total = day.classes + day.openGym;
              const classHeight = Math.round((day.classes / maxTotal) * 140);
              const gymHeight = Math.round((day.openGym / maxTotal) * 140);

              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
                  {/* Stacked bars */}
                  <div className="w-full flex flex-col justify-end" style={{ height: '140px' }}>
                    {/* Classes bar (bottom) */}
                    <motion.div
                      className="w-full rounded-t-sm bg-violet-400"
                      initial={{ height: 0 }}
                      animate={{ height: classHeight }}
                      transition={{ duration: 0.5, delay: 0.05 * weeklyAttendance.indexOf(day), ease: 'easeOut' }}
                    />
                    {/* Open gym bar (top) */}
                    <motion.div
                      className="w-full rounded-t-md bg-orange-300"
                      initial={{ height: 0 }}
                      animate={{ height: gymHeight }}
                      transition={{ duration: 0.5, delay: 0.05 * weeklyAttendance.indexOf(day) + 0.1, ease: 'easeOut' }}
                    />
                  </div>

                  {/* Total label */}
                  <span className="text-[10px] font-medium text-slate-500">{total}</span>
                  {/* Day label */}
                  <span className="text-[10px] text-slate-400">{day.day}</span>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm bg-violet-400" />
              <span className="text-xs text-slate-500">Classes</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm bg-orange-300" />
              <span className="text-xs text-slate-500">Open Gym</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
