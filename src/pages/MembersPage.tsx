import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Mail, Phone } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { members } from '@/data/mockData';
import type { Member } from '@/data/mockData';

// ─── Helpers ──────────────────────────────────────────────────────────────────

type FilterStatus = 'all' | 'active' | 'expired' | 'frozen';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const statusBadgeVariant: Record<Member['status'], 'success' | 'error' | 'warning'> = {
  active: 'success',
  expired: 'error',
  frozen: 'warning',
};

const statusLabel: Record<Member['status'], string> = {
  active: 'Active',
  expired: 'Expired',
  frozen: 'Frozen',
};

const membershipColors: Record<Member['membershipType'], string> = {
  monthly: 'bg-violet-50 text-violet-700 border border-violet-200',
  quarterly: 'bg-sky-50 text-sky-700 border border-sky-200',
  annual: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'drop-in': 'bg-amber-50 text-amber-700 border border-amber-200',
};

const membershipLabel: Record<Member['membershipType'], string> = {
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  annual: 'Annual',
  'drop-in': 'Drop-in',
};

const filterPills: { key: FilterStatus; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'expired', label: 'Expired' },
  { key: 'frozen', label: 'Frozen' },
];

// ─── Container animation ──────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
};

// ─── Member Card ──────────────────────────────────────────────────────────────

function MemberCard({ member }: { member: Member }) {
  return (
    <motion.div variants={cardVariants}>
      <Card hover padding="none" className="overflow-hidden">
        {/* Top image section */}
        <div className="relative h-44">
          <img
            src={member.avatar}
            alt={member.name}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />

          {/* Status badge — top right */}
          <div className="absolute top-3 right-3">
            <Badge variant={statusBadgeVariant[member.status]}>
              {statusLabel[member.status]}
            </Badge>
          </div>

          {/* Name + membership type — bottom left */}
          <div className="absolute bottom-3 left-3">
            <p className="text-white font-semibold text-base leading-tight">{member.name}</p>
            <p className="text-white/75 text-xs mt-0.5 capitalize">
              {membershipLabel[member.membershipType]} Membership
            </p>
          </div>
        </div>

        {/* Info section */}
        <div className="p-4 space-y-3">
          {/* 3-col stat row */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-sm font-bold text-slate-800">{member.classesAttended}</p>
              <p className="text-[10px] text-slate-400 leading-tight mt-0.5">Classes Attended</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                {formatDate(member.memberSince)}
              </p>
              <p className="text-[10px] text-slate-400 leading-tight mt-0.5">Member Since</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-700 leading-tight">
                {formatDate(member.lastCheckIn)}
              </p>
              <p className="text-[10px] text-slate-400 leading-tight mt-0.5">Last Check-in</p>
            </div>
          </div>

          {/* Membership type pill */}
          <div>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${membershipColors[member.membershipType]}`}
            >
              {membershipLabel[member.membershipType]}
            </span>
          </div>

          {/* Contact */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-stone-500">
              <Mail size={11} className="shrink-0 text-stone-400" />
              <span className="truncate">{member.email}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-stone-500">
              <Phone size={11} className="shrink-0 text-stone-400" />
              <span>{member.phone}</span>
            </div>
          </div>

          {/* Notes */}
          {member.notes && (
            <p className="text-[11px] text-slate-400 italic leading-relaxed border-t border-slate-100 pt-2">
              {member.notes}
            </p>
          )}
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MembersPage() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterStatus>('all');

  const filtered = members.filter((m) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.phone.includes(q);

    const matchesFilter = activeFilter === 'all' || m.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Members</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            {members.length} registered members
          </p>
        </div>
        <Button size="sm">
          <Plus size={16} />
          Add Member
        </Button>
      </div>

      {/* Search & Filters */}
      <Card>
        <div className="space-y-4">
          <Input
            icon={<Search size={15} />}
            placeholder="Search by name, email, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Filter pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {filterPills.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveFilter(key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  activeFilter === key
                    ? 'bg-violet-100 text-violet-700'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Member grid */}
      {filtered.length > 0 ? (
        <motion.div
          className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filtered.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </motion.div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <Search size={24} className="text-slate-400" />
          </div>
          <p className="text-slate-600 font-medium">No members found</p>
          <p className="text-slate-400 text-sm mt-1">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}
    </div>
  );
}
