// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface Member {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  membershipType: 'monthly' | 'quarterly' | 'annual' | 'drop-in'
  memberSince: string
  expiresAt: string
  status: 'active' | 'expired' | 'frozen'
  classesAttended: number
  lastCheckIn: string
  emergencyContact: string
  notes: string
}

export interface ClassSession {
  id: string
  name: string
  type: 'yoga' | 'hiit' | 'pilates' | 'boxing' | 'spin' | 'strength'
  instructor: string
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'
  time: string
  duration: number
  capacity: number
  enrolled: number
  room: string
  color: string
  status: 'scheduled' | 'full' | 'cancelled'
}

export interface CheckInRecord {
  id: string
  memberName: string
  memberAvatar: string
  className: string
  checkInTime: string
  type: 'class' | 'open-gym'
}

export interface DashboardStats {
  totalMembers: number
  activeMembers: number
  classesToday: number
  monthlyRevenue: number
  membersTrend: number
  classesTrend: number
  revenueTrend: number
  retentionRate: number
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export const dashboardStats: DashboardStats = {
  totalMembers: 280,
  activeMembers: 245,
  classesToday: 12,
  monthlyRevenue: 24850,
  membersTrend: 8.4,
  classesTrend: 12.0,
  revenueTrend: 6.2,
  retentionRate: -1.3,
}

// ─── Monthly Revenue ──────────────────────────────────────────────────────────

export const monthlyRevenue: { month: string; revenue: number; members: number }[] = [
  { month: 'May',  revenue: 17200, members: 198 },
  { month: 'Jun',  revenue: 18450, members: 211 },
  { month: 'Jul',  revenue: 19100, members: 218 },
  { month: 'Aug',  revenue: 20300, members: 226 },
  { month: 'Sep',  revenue: 19850, members: 222 },
  { month: 'Oct',  revenue: 21400, members: 234 },
  { month: 'Nov',  revenue: 22100, members: 240 },
  { month: 'Dec',  revenue: 20800, members: 237 },
  { month: 'Jan',  revenue: 21600, members: 241 },
  { month: 'Feb',  revenue: 22950, members: 248 },
  { month: 'Mar',  revenue: 23700, members: 254 },
  { month: 'Apr',  revenue: 24850, members: 280 },
]

// ─── Weekly Attendance ────────────────────────────────────────────────────────

export const weeklyAttendance: { day: string; classes: number; openGym: number }[] = [
  { day: 'Mon', classes: 42, openGym: 28 },
  { day: 'Tue', classes: 38, openGym: 31 },
  { day: 'Wed', classes: 51, openGym: 24 },
  { day: 'Thu', classes: 45, openGym: 29 },
  { day: 'Fri', classes: 56, openGym: 33 },
  { day: 'Sat', classes: 63, openGym: 41 },
  { day: 'Sun', classes: 34, openGym: 19 },
]

// ─── Members ──────────────────────────────────────────────────────────────────

export const members: Member[] = [
  {
    id: 'm1',
    name: 'Jordan Ellis',
    email: 'jordan.ellis@email.com',
    phone: '(555) 204-8831',
    avatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&h=200&fit=crop&crop=face',
    membershipType: 'annual',
    memberSince: '2023-02-14',
    expiresAt: '2026-02-14',
    status: 'active',
    classesAttended: 134,
    lastCheckIn: '2026-04-24',
    emergencyContact: 'Casey Ellis — (555) 204-9900',
    notes: 'Prefers morning HIIT classes. Knee injury — avoid high-impact modifications.',
  },
  {
    id: 'm2',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '(555) 317-4402',
    avatar: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=200&h=200&fit=crop&crop=face',
    membershipType: 'quarterly',
    memberSince: '2024-01-08',
    expiresAt: '2026-07-08',
    status: 'active',
    classesAttended: 67,
    lastCheckIn: '2026-04-23',
    emergencyContact: 'Raj Sharma — (555) 317-5510',
    notes: 'Yoga & pilates enthusiast. Interested in instructor certification program.',
  },
  {
    id: 'm3',
    name: 'Marcus Webb',
    email: 'marcus.webb@email.com',
    phone: '(555) 489-7723',
    avatar: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=200&h=200&fit=crop&crop=face',
    membershipType: 'monthly',
    memberSince: '2025-09-03',
    expiresAt: '2026-05-03',
    status: 'active',
    classesAttended: 22,
    lastCheckIn: '2026-04-22',
    emergencyContact: 'Diane Webb — (555) 489-6601',
    notes: 'Newcomer. Interested in strength training and spin classes.',
  },
  {
    id: 'm4',
    name: 'Leila Navarro',
    email: 'leila.navarro@email.com',
    phone: '(555) 561-0094',
    avatar: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&h=200&fit=crop&crop=face',
    membershipType: 'annual',
    memberSince: '2022-06-20',
    expiresAt: '2025-06-20',
    status: 'expired',
    classesAttended: 212,
    lastCheckIn: '2025-06-15',
    emergencyContact: 'Hector Navarro — (555) 561-1190',
    notes: 'Long-time member. Renewal outreach pending. Top attendee for boxing.',
  },
  {
    id: 'm5',
    name: 'Devon Kingsley',
    email: 'devon.kingsley@email.com',
    phone: '(555) 743-2281',
    avatar: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=200&h=200&fit=crop&crop=face',
    membershipType: 'quarterly',
    memberSince: '2024-11-12',
    expiresAt: '2026-08-12',
    status: 'active',
    classesAttended: 48,
    lastCheckIn: '2026-04-24',
    emergencyContact: 'Amber Kingsley — (555) 743-3390',
    notes: 'Attends early morning open gym consistently. Interested in personal training.',
  },
  {
    id: 'm6',
    name: 'Simone Okafor',
    email: 'simone.okafor@email.com',
    phone: '(555) 826-5547',
    avatar: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=200&h=200&fit=crop&crop=face',
    membershipType: 'annual',
    memberSince: '2023-08-30',
    expiresAt: '2026-08-30',
    status: 'frozen',
    classesAttended: 88,
    lastCheckIn: '2026-03-01',
    emergencyContact: 'Emeka Okafor — (555) 826-6680',
    notes: 'Membership frozen due to travel. Resumes May 1. Pilates & yoga focus.',
  },
  {
    id: 'm7',
    name: 'Ryan Toscano',
    email: 'ryan.toscano@email.com',
    phone: '(555) 912-3368',
    avatar: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&h=200&fit=crop&crop=face',
    membershipType: 'monthly',
    memberSince: '2026-03-15',
    expiresAt: '2026-05-15',
    status: 'active',
    classesAttended: 11,
    lastCheckIn: '2026-04-21',
    emergencyContact: 'Gina Toscano — (555) 912-4470',
    notes: 'Trial-to-member conversion. Enjoys boxing and HIIT. Follow up on upgrade.',
  },
  {
    id: 'm8',
    name: 'Aisha Monroe',
    email: 'aisha.monroe@email.com',
    phone: '(555) 035-7712',
    avatar: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=200&h=200&fit=crop&crop=face',
    membershipType: 'drop-in',
    memberSince: '2026-04-10',
    expiresAt: '2026-04-10',
    status: 'active',
    classesAttended: 3,
    lastCheckIn: '2026-04-24',
    emergencyContact: 'Trina Monroe — (555) 035-8890',
    notes: 'Drop-in visitor. Attended spin and yoga. Potential member acquisition.',
  },
]

// ─── Class Schedule ───────────────────────────────────────────────────────────

export const schedule: ClassSession[] = [
  // Monday
  {
    id: 'c1',
    name: 'Morning Flow Yoga',
    type: 'yoga',
    instructor: 'Sarah',
    day: 'Mon',
    time: '07:00',
    duration: 60,
    capacity: 20,
    enrolled: 14,
    room: 'Studio A',
    color: 'violet',
    status: 'scheduled',
  },
  {
    id: 'c2',
    name: 'HIIT Ignite',
    type: 'hiit',
    instructor: 'Alex',
    day: 'Mon',
    time: '09:00',
    duration: 45,
    capacity: 25,
    enrolled: 25,
    room: 'Studio B',
    color: 'orange',
    status: 'full',
  },
  {
    id: 'c3',
    name: 'Power Strength',
    type: 'strength',
    instructor: 'Tom',
    day: 'Mon',
    time: '18:00',
    duration: 60,
    capacity: 20,
    enrolled: 16,
    room: 'Studio B',
    color: 'amber',
    status: 'scheduled',
  },

  // Tuesday
  {
    id: 'c4',
    name: 'Core Pilates',
    type: 'pilates',
    instructor: 'Jess',
    day: 'Tue',
    time: '08:00',
    duration: 55,
    capacity: 18,
    enrolled: 12,
    room: 'Studio A',
    color: 'sky',
    status: 'scheduled',
  },
  {
    id: 'c5',
    name: 'Spin Surge',
    type: 'spin',
    instructor: 'Mike',
    day: 'Tue',
    time: '12:00',
    duration: 45,
    capacity: 22,
    enrolled: 19,
    room: 'Spin Room',
    color: 'emerald',
    status: 'scheduled',
  },
  {
    id: 'c6',
    name: 'Boxing Basics',
    type: 'boxing',
    instructor: 'Alex',
    day: 'Tue',
    time: '19:00',
    duration: 60,
    capacity: 15,
    enrolled: 15,
    room: 'Boxing Ring',
    color: 'red',
    status: 'full',
  },

  // Wednesday
  {
    id: 'c7',
    name: 'Sunrise Yoga',
    type: 'yoga',
    instructor: 'Sarah',
    day: 'Wed',
    time: '06:30',
    duration: 60,
    capacity: 20,
    enrolled: 9,
    room: 'Studio A',
    color: 'violet',
    status: 'scheduled',
  },
  {
    id: 'c8',
    name: 'HIIT Storm',
    type: 'hiit',
    instructor: 'Tom',
    day: 'Wed',
    time: '10:00',
    duration: 45,
    capacity: 25,
    enrolled: 21,
    room: 'Studio B',
    color: 'orange',
    status: 'scheduled',
  },
  {
    id: 'c9',
    name: 'Evening Spin',
    type: 'spin',
    instructor: 'Mike',
    day: 'Wed',
    time: '17:30',
    duration: 50,
    capacity: 22,
    enrolled: 17,
    room: 'Spin Room',
    color: 'emerald',
    status: 'scheduled',
  },

  // Thursday
  {
    id: 'c10',
    name: 'Sculpt Pilates',
    type: 'pilates',
    instructor: 'Jess',
    day: 'Thu',
    time: '09:00',
    duration: 55,
    capacity: 18,
    enrolled: 13,
    room: 'Studio A',
    color: 'sky',
    status: 'scheduled',
  },
  {
    id: 'c11',
    name: 'Combat Boxing',
    type: 'boxing',
    instructor: 'Alex',
    day: 'Thu',
    time: '18:30',
    duration: 60,
    capacity: 15,
    enrolled: 11,
    room: 'Boxing Ring',
    color: 'red',
    status: 'scheduled',
  },

  // Friday
  {
    id: 'c12',
    name: 'Strength Circuit',
    type: 'strength',
    instructor: 'Tom',
    day: 'Fri',
    time: '07:00',
    duration: 60,
    capacity: 20,
    enrolled: 18,
    room: 'Studio B',
    color: 'amber',
    status: 'scheduled',
  },
  {
    id: 'c13',
    name: 'Vinyasa Flow',
    type: 'yoga',
    instructor: 'Sarah',
    day: 'Fri',
    time: '12:00',
    duration: 60,
    capacity: 20,
    enrolled: 16,
    room: 'Studio A',
    color: 'violet',
    status: 'scheduled',
  },
  {
    id: 'c14',
    name: 'Spin Rush',
    type: 'spin',
    instructor: 'Mike',
    day: 'Fri',
    time: '18:00',
    duration: 45,
    capacity: 22,
    enrolled: 22,
    room: 'Spin Room',
    color: 'emerald',
    status: 'full',
  },

  // Saturday
  {
    id: 'c15',
    name: 'Weekend HIIT',
    type: 'hiit',
    instructor: 'Alex',
    day: 'Sat',
    time: '09:00',
    duration: 50,
    capacity: 30,
    enrolled: 27,
    room: 'Studio B',
    color: 'orange',
    status: 'scheduled',
  },
  {
    id: 'c16',
    name: 'Restorative Yoga',
    type: 'yoga',
    instructor: 'Jess',
    day: 'Sat',
    time: '11:00',
    duration: 75,
    capacity: 20,
    enrolled: 14,
    room: 'Studio A',
    color: 'violet',
    status: 'scheduled',
  },

  // Sunday
  {
    id: 'c17',
    name: 'Sunday Pilates',
    type: 'pilates',
    instructor: 'Jess',
    day: 'Sun',
    time: '10:00',
    duration: 55,
    capacity: 18,
    enrolled: 10,
    room: 'Studio A',
    color: 'sky',
    status: 'scheduled',
  },
  {
    id: 'c18',
    name: 'Boxing Cardio',
    type: 'boxing',
    instructor: 'Tom',
    day: 'Sun',
    time: '14:00',
    duration: 60,
    capacity: 15,
    enrolled: 8,
    room: 'Boxing Ring',
    color: 'red',
    status: 'scheduled',
  },
]

// ─── Today's Check-ins ────────────────────────────────────────────────────────

export const todayCheckIns: CheckInRecord[] = [
  {
    id: 'ci1',
    memberName: 'Jordan Ellis',
    memberAvatar: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=200&h=200&fit=crop&crop=face',
    className: 'Morning Flow Yoga',
    checkInTime: '07:02 AM',
    type: 'class',
  },
  {
    id: 'ci2',
    memberName: 'Devon Kingsley',
    memberAvatar: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=200&h=200&fit=crop&crop=face',
    className: 'Open Gym',
    checkInTime: '07:48 AM',
    type: 'open-gym',
  },
  {
    id: 'ci3',
    memberName: 'Ryan Toscano',
    memberAvatar: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&h=200&fit=crop&crop=face',
    className: 'HIIT Ignite',
    checkInTime: '08:55 AM',
    type: 'class',
  },
  {
    id: 'ci4',
    memberName: 'Priya Sharma',
    memberAvatar: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=200&h=200&fit=crop&crop=face',
    className: 'Core Pilates',
    checkInTime: '09:03 AM',
    type: 'class',
  },
  {
    id: 'ci5',
    memberName: 'Marcus Webb',
    memberAvatar: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=200&h=200&fit=crop&crop=face',
    className: 'Open Gym',
    checkInTime: '10:21 AM',
    type: 'open-gym',
  },
  {
    id: 'ci6',
    memberName: 'Aisha Monroe',
    memberAvatar: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=200&h=200&fit=crop&crop=face',
    className: 'Spin Surge',
    checkInTime: '11:58 AM',
    type: 'class',
  },
]

// ─── Membership Plans ─────────────────────────────────────────────────────────

export const membershipPlans: {
  name: string
  price: number
  duration: string
  features: string[]
}[] = [
  {
    name: 'Monthly',
    price: 79,
    duration: '1 month',
    features: [
      'Unlimited group classes',
      'Open gym access',
      'Locker room & towel service',
      'FitForge mobile app',
    ],
  },
  {
    name: 'Quarterly',
    price: 199,
    duration: '3 months',
    features: [
      'Everything in Monthly',
      '1 free personal training session',
      'Guest pass (2×/quarter)',
      'Nutrition consultation',
    ],
  },
  {
    name: 'Annual',
    price: 699,
    duration: '12 months',
    features: [
      'Everything in Quarterly',
      '6 free personal training sessions',
      'Unlimited guest passes',
      'Priority class booking',
      'Free merch kit',
    ],
  },
  {
    name: 'Drop-in',
    price: 25,
    duration: 'per visit',
    features: [
      'Single class or open gym',
      'Locker room access',
      'FitForge app (read-only)',
    ],
  },
]
