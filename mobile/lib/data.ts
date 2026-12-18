// shortcut: static demo data from the Flowstep designs; replace with the API once the backend exists.
import type { Tone } from '@/components/ui';

export type CallKind = 'ai' | 'you' | 'missed';
export const callBadge: Record<CallKind, { label: string; tone: Tone }> = {
  ai: { label: 'Handled', tone: 'success' },
  you: { label: 'You answered', tone: 'success' },
  missed: { label: 'Missed', tone: 'destructive' },
};

export const calls = [
  { id: 'priya', name: 'Priya Sharma', initials: 'PS', phone: '+91 98220 11440', detail: 'AI answered · 2m 18s', time: '10:42 AM', day: 'Today', kind: 'ai' as CallKind },
  { id: 'rohan', name: 'Rohan Mehta', initials: 'RM', phone: '+91 99876 12004', detail: 'You answered · 6m 04s', time: '9:18 AM', day: 'Today', kind: 'you' as CallKind },
  { id: 'neha', name: 'Neha Iyer', initials: 'NI', phone: '+91 90001 77421', detail: 'Missed call', time: '8:06 AM', day: 'Today', kind: 'missed' as CallKind },
  { id: 'aarav', name: 'Aarav Kapoor', initials: 'AK', phone: '+91 98760 44218', detail: 'AI answered · 48s', time: 'Yesterday, 6:32 PM', day: 'Yesterday', kind: 'ai' as CallKind },
];

export const contacts = [
  { id: 'priya', name: 'Priya Sharma', initials: 'PS', label: 'Work', phone: '+91 98220 11440', vip: true, frequent: true },
  { id: 'rohan', name: 'Rohan Mehta', initials: 'RM', label: 'Work', phone: '+91 99876 12004', frequent: true },
  { id: 'neha', name: 'Neha Iyer', initials: 'NI', label: 'Personal', phone: '+91 90001 77421' },
  { id: 'kabir', name: 'Kabir Singh', initials: 'KS', label: 'Work', phone: '+91 90123 66789' },
];

/** Case-insensitive match on name or phone digits. */
export function matches(q: string, ...fields: string[]) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  const digits = s.replace(/\D/g, '');
  return fields.some((f) => f.toLowerCase().includes(s) || (digits.length > 0 && f.replace(/\D/g, '').includes(digits)));
}
