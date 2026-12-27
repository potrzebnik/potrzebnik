import type { NeedPriority, NeedStatus } from '@/write/domain/entities/need';

const NEW_FOR_DAYS = 7;
const EXPIRING_WITHIN_DAYS = 7;
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const NEED_BADGES = {
  URGENT: { id: 'urgent', label: 'Pilne' },
  EXPIRING: { id: 'expiring', label: 'Niedługo wygasa' },
  NEW: { id: 'new', label: 'Nowość' },
  ONGOING: { id: 'ongoing', label: 'Zbiórka trwa' },
} as const;

export type NeedBadge = (typeof NEED_BADGES)[keyof typeof NEED_BADGES];

interface NeedBadgeSource {
  priority: NeedPriority;
  status: NeedStatus;
  createdAt: Date;
  deadline: string | null;
}

// A deadline is a calendar day in Poland, not an instant, so "today" must be
// too: the server's own clock may run in another time zone.
const warsawDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Warsaw',
});

function daysUntil(deadline: string, now: Date) {
  return (Date.parse(deadline) - Date.parse(warsawDay.format(now))) / DAY_IN_MS;
}

export function getNeedBadges(need: NeedBadgeSource, now: Date): NeedBadge[] {
  const badges: NeedBadge[] = [];

  if (need.priority === 'CRITICAL' || need.priority === 'HIGH') {
    badges.push(NEED_BADGES.URGENT);
  }

  if (need.deadline !== null) {
    const daysLeft = daysUntil(need.deadline, now);

    if (daysLeft >= 0 && daysLeft <= EXPIRING_WITHIN_DAYS) {
      badges.push(NEED_BADGES.EXPIRING);
    }
  }

  if (now.getTime() - need.createdAt.getTime() <= NEW_FOR_DAYS * DAY_IN_MS) {
    badges.push(NEED_BADGES.NEW);
  }

  if (need.status === 'ACTIVE') {
    badges.push(NEED_BADGES.ONGOING);
  }

  return badges;
}
