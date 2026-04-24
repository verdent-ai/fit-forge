import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, MapPin, Plus, User } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { schedule } from '@/data/mockData'
import type { ClassSession } from '@/data/mockData'

// ─── Types ────────────────────────────────────────────────────────────────────

type Day = ClassSession['day']

const DAYS: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// ─── Color mapping ────────────────────────────────────────────────────────────

const typeColors: Record<string, { bg: string; text: string; accent: string; bar: string }> = {
  yoga:     { bg: 'bg-violet-50',  text: 'text-violet-700',  accent: 'bg-violet-100',  bar: 'bg-violet-500'  },
  hiit:     { bg: 'bg-orange-50',  text: 'text-orange-700',  accent: 'bg-orange-100',  bar: 'bg-orange-500'  },
  pilates:  { bg: 'bg-sky-50',     text: 'text-sky-700',     accent: 'bg-sky-100',     bar: 'bg-sky-500'     },
  boxing:   { bg: 'bg-red-50',     text: 'text-red-700',     accent: 'bg-red-100',     bar: 'bg-red-500'     },
  spin:     { bg: 'bg-emerald-50', text: 'text-emerald-700', accent: 'bg-emerald-100', bar: 'bg-emerald-500' },
  strength: { bg: 'bg-amber-50',   text: 'text-amber-700',   accent: 'bg-amber-100',   bar: 'bg-amber-500'   },
}

const accentBorderColor: Record<string, string> = {
  yoga:     'bg-violet-500',
  hiit:     'bg-orange-500',
  pilates:  'bg-sky-500',
  boxing:   'bg-red-500',
  spin:     'bg-emerald-500',
  strength: 'bg-amber-500',
}

// ─── Badge variant for status ─────────────────────────────────────────────────

const statusVariant = (
  status: string
): 'success' | 'warning' | 'error' | 'default' => {
  if (status === 'scheduled') return 'success'
  if (status === 'full')      return 'warning'
  if (status === 'cancelled') return 'error'
  return 'default'
}

// ─── Capacity bar color ───────────────────────────────────────────────────────

const capacityBarColor = (enrolled: number, capacity: number): string => {
  const ratio = enrolled / capacity
  if (ratio >= 1)   return 'bg-red-500'
  if (ratio >= 0.8) return 'bg-amber-400'
  return 'bg-emerald-500'
}

// ─── Animation variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

// ─── Schedule Class Card ──────────────────────────────────────────────────────

function ClassCard({ cls }: { cls: ClassSession }) {
  const colors = typeColors[cls.type] ?? {
    bg: 'bg-slate-50', text: 'text-slate-700', accent: 'bg-slate-100', bar: 'bg-slate-500',
  }
  const fillPct = Math.min((cls.enrolled / cls.capacity) * 100, 100)
  const barColor = capacityBarColor(cls.enrolled, cls.capacity)
  const accentBar = accentBorderColor[cls.type] ?? 'bg-slate-400'

  return (
    <motion.div variants={cardVariants}>
      <Card padding="none" hover className="overflow-hidden flex">
        {/* Left color accent bar */}
        <div className={`w-1 flex-shrink-0 ${accentBar}`} />

        <div className="flex-1 p-5 space-y-3">
          {/* Class name + type badge */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900 leading-tight">{cls.name}</h3>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize flex-shrink-0 ${colors.accent} ${colors.text}`}
            >
              {cls.type}
            </span>
          </div>

          {/* Instructor */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <User className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{cls.instructor}</span>
          </div>

          {/* Time + Duration */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{cls.time}</span>
            <span className="text-slate-300">·</span>
            <span>{cls.duration} min</span>
          </div>

          {/* Room */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{cls.room}</span>
          </div>

          {/* Capacity bar */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-500">Capacity</span>
              <span className="text-xs font-medium text-slate-600">
                {cls.enrolled}/{cls.capacity}
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                style={{ width: `${fillPct}%` }}
              />
            </div>
          </div>

          {/* Status badge */}
          <div>
            <Badge variant={statusVariant(cls.status)} className="capitalize">
              {cls.status}
            </Badge>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SchedulePage() {
  const [activeDay, setActiveDay] = useState<Day>('Mon')

  const dayClasses = schedule.filter((s) => s.day === activeDay)

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Class Schedule</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your weekly class timetable</p>
        </div>
        <Button size="md">
          <Plus className="w-4 h-4" />
          Add Class
        </Button>
      </div>

      {/* Day Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {DAYS.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`
              px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex-shrink-0
              ${
                activeDay === day
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-200'
              }
            `}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Grid */}
      <AnimatePresence mode="wait">
        {dayClasses.length > 0 ? (
          <motion.div
            key={activeDay}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            {dayClasses.map((cls) => (
              <ClassCard key={cls.id} cls={cls} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={`empty-${activeDay}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
              <Calendar className="w-7 h-7 text-slate-400" />
            </div>
            <h3 className="text-base font-semibold text-slate-700">No classes scheduled</h3>
            <p className="text-sm text-slate-400 mt-1">
              There are no classes on {activeDay}. Add one to get started.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
