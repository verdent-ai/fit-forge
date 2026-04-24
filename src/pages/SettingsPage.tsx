import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, CreditCard, Shield, Globe, Bell, Palette, User } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

// ─── Types ────────────────────────────────────────────────────────────────────

interface NotificationSetting {
  id: string;
  label: string;
  enabled: boolean;
}

type ThemeOption = 'light' | 'dark' | 'system';

// ─── Toggle component ─────────────────────────────────────────────────────────

function Toggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={enabled}
      onClick={onToggle}
      className={`relative w-10 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 ${
        enabled ? 'bg-violet-500' : 'bg-slate-200'
      }`}
      style={{ height: '22px' }}
    >
      <motion.span
        className="absolute top-0.5 left-0.5 w-[18px] h-[18px] bg-white rounded-full shadow-sm"
        animate={{ x: enabled ? 18 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />
    </button>
  );
}

// ─── Quick link card ──────────────────────────────────────────────────────────

interface QuickLinkProps {
  icon: React.ReactNode;
  label: string;
  iconBg: string;
  iconColor: string;
}

function QuickLink({ icon, label, iconBg, iconColor }: QuickLinkProps) {
  return (
    <Card hover className="cursor-pointer">
      <div className="flex flex-col items-center gap-3 py-2">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg}`}>
          <span className={iconColor}>{icon}</span>
        </div>
        <p className="text-sm font-medium text-slate-700">{label}</p>
      </div>
    </Card>
  );
}

// ─── Brand colors ─────────────────────────────────────────────────────────────

const brandColors = [
  { hex: '#6366F1', label: 'Violet' },
  { hex: '#F97316', label: 'Orange' },
  { hex: '#10B981', label: 'Emerald' },
  { hex: '#3B82F6', label: 'Blue' },
  { hex: '#EF4444', label: 'Red' },
  { hex: '#EC4899', label: 'Pink' },
];

// ─── Initial notification settings ───────────────────────────────────────────

const initialNotifications: NotificationSetting[] = [
  { id: 'n1', label: 'Email notifications for new bookings', enabled: true },
  { id: 'n2', label: 'SMS reminders before classes', enabled: true },
  { id: 'n3', label: 'Weekly attendance reports', enabled: false },
  { id: 'n4', label: 'Membership expiry alerts', enabled: true },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const [notifications, setNotifications] = useState<NotificationSetting[]>(initialNotifications);
  const [selectedColor, setSelectedColor] = useState('#6366F1');
  const [activeTheme, setActiveTheme] = useState<ThemeOption>('light');

  function toggleNotification(id: string) {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n))
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage your studio and account preferences
        </p>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickLink
          icon={<Building2 size={20} />}
          label="Studio"
          iconBg="bg-violet-100"
          iconColor="text-violet-600"
        />
        <QuickLink
          icon={<CreditCard size={20} />}
          label="Billing"
          iconBg="bg-sky-100"
          iconColor="text-sky-600"
        />
        <QuickLink
          icon={<Shield size={20} />}
          label="Security"
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
        />
        <QuickLink
          icon={<Globe size={20} />}
          label="Integrations"
          iconBg="bg-orange-100"
          iconColor="text-orange-600"
        />
      </div>

      {/* Studio Profile */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
            <User size={18} className="text-violet-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">Studio Profile</h2>
            <p className="text-xs text-slate-400">Update your studio information</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Input label="Studio Name" defaultValue="FitForge Downtown" />
          <Input label="Email" defaultValue="hello@fitforge.com" type="email" />
          <Input label="Phone" defaultValue="+1 (555) 987-6543" type="tel" />
          <Input label="Address" defaultValue="456 Iron Ave, Portland, OR" />
        </div>

        <Button size="sm">Save Changes</Button>
      </Card>

      {/* Notifications */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center">
            <Bell size={18} className="text-sky-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">Notifications</h2>
            <p className="text-xs text-slate-400">Choose how you receive updates</p>
          </div>
        </div>

        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className="flex items-center justify-between gap-4 py-2 border-b border-slate-50 last:border-0"
            >
              <p className="text-sm text-slate-700">{notif.label}</p>
              <Toggle
                enabled={notif.enabled}
                onToggle={() => toggleNotification(notif.id)}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
            <Palette size={18} className="text-orange-600" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-800">Appearance</h2>
            <p className="text-xs text-slate-400">Customize colors and theme</p>
          </div>
        </div>

        {/* Brand color picker */}
        <div className="mb-6">
          <p className="text-sm font-medium text-slate-700 mb-3">Brand Color</p>
          <div className="flex items-center gap-3 flex-wrap">
            {brandColors.map(({ hex, label }) => (
              <button
                key={hex}
                title={label}
                onClick={() => setSelectedColor(hex)}
                className={`w-8 h-8 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-400 ${
                  selectedColor === hex
                    ? 'ring-2 ring-offset-2 ring-slate-400 scale-110'
                    : 'hover:scale-105'
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>

        {/* Theme selector */}
        <div>
          <p className="text-sm font-medium text-slate-700 mb-3">Theme</p>
          <div className="flex items-center gap-2">
            {(['light', 'dark', 'system'] as ThemeOption[]).map((theme) => (
              <button
                key={theme}
                onClick={() => setActiveTheme(theme)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  activeTheme === theme
                    ? 'bg-violet-100 text-violet-700 shadow-sm'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
