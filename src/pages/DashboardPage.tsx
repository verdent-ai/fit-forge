import { motion } from 'framer-motion'
import {
  Users,
  UserCheck,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
} from 'lucide-react'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import {
  dashboardStats,
  monthlyRevenue,
  weeklyAttendance,
  schedule,
  todayCheckIns,
} from '@/data/mockData'

// ─── Helpers ─────────────────────────────────────────────────────────────────

const today = new Date()
const dateLabel = today.toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

const todaySchedule = schedule.filter((s) => s.day === 'Mon').slice(0, 6)

const classTypeDot: Record<string, string> = {
  yoga:     'bg-violet-500',
  hiit:     'bg-orange-500',
  pilates:  'bg-sky-500',
  boxing:   'bg-red-500',
  spin:     'bg-emerald-500',
  strength: 'bg-amber-500',
}

const statusVariant = (
  status: string
): 'success' | 'error' | 'warning' | 'default' => {
  if (status === 'scheduled') return 'success'
  if (status === 'full') return 'warning'
  if (status === 'cancelled') return 'error'
  return 'default'
}

// ─── Custom Tooltip for Revenue Chart ────────────────────────────────────────

const RevenueTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      <p className="text-violet-600 font-medium">
        ${(payload[0].value as number).toLocaleString()}
      </p>
    </div>
  )
}

// ─── Custom Tooltip for Attendance Chart ─────────────────────────────────────

const AttendanceTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.fill }} className="font-medium">
          {p.dataKey === 'classes' ? 'Classes' : 'Open Gym'}: {p.value}
        </p>
      ))}
    </div>
  )
}

// ─── Stat Card data ───────────────────────────────────────────────────────────

const stats = [
  {
    label: 'Total Members',
    value: dashboardStats.totalMembers,
    icon: Users,
    iconBg: 'bg-violet-500',
    circleBg: 'bg-violet-400/20',
    trend: dashboardStats.membersTrend,
  },
  {
    label: 'Active Members',
    value: dashboardStats.activeMembers,
    icon: UserCheck,
    iconBg: 'bg-emerald-500',
    circleBg: 'bg-emerald-400/20',
    trend: dashboardStats.retentionRate,
  },
  {
    label: 'Classes Today',
    value: dashboardStats.classesToday,
    icon: Calendar,
    iconBg: 'bg-orange-500',
    circleBg: 'bg-orange-400/20',
    trend: dashboardStats.classesTrend,
  },
  {
    label: 'Monthly Revenue',
    value: '$24.8k',
    icon: DollarSign,
    iconBg: 'bg-sky-500',
    circleBg: 'bg-sky-400/20',
    trend: dashboardStats.revenueTrend,
  },
]

// ─── Animation variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">

      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good Morning, Coach Alex</h1>
          <p className="text-slate-500 text-sm mt-0.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {dateLabel}
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <motion.div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {stats.map((stat) => {
          const Icon = stat.icon
          const positive = stat.trend >= 0
          return (
            <motion.div key={stat.label} variants={cardVariants}>
              <Card className="relative overflow-hidden" padding="md">
                {/* Decorative circle */}
                <div
                  className={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full ${stat.circleBg}`}
                />

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </p>
                    <div
                      className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
                        positive ? 'text-emerald-600' : 'text-red-500'
                      }`}
                    >
                      {positive ? (
                        <TrendingUp className="w-3.5 h-3.5" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5" />
                      )}
                      {positive ? '+' : ''}{stat.trend}%
                    </div>
                  </div>
                  <div className={`${stat.iconBg} p-2.5 rounded-xl`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Revenue Overview */}
        <Card className="lg:col-span-2" padding="md">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-900">Revenue Overview</h2>
            <p className="text-xs text-slate-500 mt-0.5">Monthly revenue — last 12 months</p>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={monthlyRevenue} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<RevenueTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#7c3aed"
                strokeWidth={2.5}
                fill="url(#revenueGradient)"
                dot={false}
                activeDot={{ r: 5, fill: '#7c3aed', strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly Attendance */}
        <Card padding="md">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-900">Weekly Attendance</h2>
            <p className="text-xs text-slate-500 mt-0.5">Classes vs. open gym</p>
          </div>
          <div className="flex items-center gap-4 mb-3">
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2.5 h-2.5 rounded-sm bg-violet-500 inline-block" />
              Classes
            </span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="w-2.5 h-2.5 rounded-sm bg-orange-400 inline-block" />
              Open Gym
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={weeklyAttendance}
              margin={{ top: 4, right: 4, left: -24, bottom: 0 }}
              barSize={14}
            >
              <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#94a3b8' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<AttendanceTooltip />} />
              <Bar
                dataKey="classes"
                stackId="a"
                fill="#7c3aed"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="openGym"
                stackId="a"
                fill="#fb923c"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Today's Schedule */}
        <Card padding="none">
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Today's Schedule</h2>
              <p className="text-xs text-slate-500 mt-0.5">{todaySchedule.length} classes</p>
            </div>
            <a
              href="#"
              className="text-xs font-medium text-violet-600 hover:text-violet-700 transition-colors"
            >
              View Full Schedule
            </a>
          </div>
          <ul className="divide-y divide-slate-50">
            {todaySchedule.map((cls) => (
              <li key={cls.id} className="flex items-center gap-3 px-6 py-3.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                    classTypeDot[cls.type] ?? 'bg-slate-400'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{cls.name}</p>
                  <p className="text-xs text-slate-400 truncate">{cls.instructor}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-medium text-slate-600">{cls.time}</p>
                  <p className="text-xs text-slate-400">
                    {cls.enrolled}/{cls.capacity}
                  </p>
                </div>
                <Badge variant={statusVariant(cls.status)} className="capitalize flex-shrink-0">
                  {cls.status}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>

        {/* Recent Check-ins */}
        <Card padding="none">
          <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Recent Check-ins</h2>
              <p className="text-xs text-slate-500 mt-0.5">{todayCheckIns.length} today</p>
            </div>
            <a
              href="#"
              className="text-xs font-medium text-violet-600 hover:text-violet-700 transition-colors"
            >
              View All
            </a>
          </div>
          <ul className="divide-y divide-slate-50">
            {todayCheckIns.map((ci) => (
              <li key={ci.id} className="flex items-center gap-3 px-6 py-3.5">
                <img
                  src={ci.memberAvatar}
                  alt={ci.memberName}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{ci.memberName}</p>
                  <p className="text-xs text-slate-400 truncate">{ci.className}</p>
                </div>
                <p className="text-xs text-slate-500 flex-shrink-0">{ci.checkInTime}</p>
                <Badge
                  variant={ci.type === 'class' ? 'violet' : 'info'}
                  className="flex-shrink-0 capitalize"
                >
                  {ci.type === 'open-gym' ? 'Open Gym' : 'Class'}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}
