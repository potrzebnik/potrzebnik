import { describe, expect, it } from 'vitest';

import { getNeedBadges } from './need-badges';

const now = new Date('2026-03-10T12:00:00Z');

const need = {
  priority: 'MEDIUM',
  status: 'ACTIVE',
  createdAt: new Date('2026-01-01T00:00:00Z'),
  deadline: null,
} as const;

function badgeIds(overrides: Partial<Parameters<typeof getNeedBadges>[0]>) {
  return getNeedBadges({ ...need, ...overrides }, now).map((badge) => badge.id);
}

describe('getNeedBadges', () => {
  it.each([
    ['CRITICAL', ['urgent', 'ongoing']],
    ['HIGH', ['urgent', 'ongoing']],
    ['MEDIUM', ['ongoing']],
    ['LOW', ['ongoing']],
  ] as const)('maps %s priority', (priority, expected) => {
    expect(badgeIds({ priority })).toEqual(expected);
  });

  it.each([
    ['2026-03-09', false],
    ['2026-03-10', true],
    ['2026-03-17', true],
    ['2026-03-18', false],
  ])('marks deadline %s as expiring: %s', (deadline, expected) => {
    expect(badgeIds({ deadline }).includes('expiring')).toBe(expected);
  });

  it('counts the deadline from the day in Warsaw, not in UTC', () => {
    const lateEvening = new Date('2026-03-10T23:30:00Z');

    expect(
      getNeedBadges({ ...need, deadline: '2026-03-10' }, lateEvening),
    ).not.toContainEqual(expect.objectContaining({ id: 'expiring' }));
  });

  it.each([
    ['2026-03-03T12:00:00Z', true],
    ['2026-03-03T11:59:59Z', false],
  ])('marks a need created at %s as new: %s', (createdAt, expected) => {
    expect(badgeIds({ createdAt: new Date(createdAt) }).includes('new')).toBe(
      expected,
    );
  });

  it('does not report a fulfilled need as ongoing', () => {
    expect(badgeIds({ status: 'FULFILLED' })).toEqual([]);
  });
});
