import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { createPostgresIntegrationHarness } from '../../test/postgres-integration-harness';
import * as schema from '../schema';

import { listActiveNeeds } from './list-active-needs';

const day = (value: number) => new Date(Date.UTC(2026, 0, value));

describe('listActiveNeeds', () => {
  let harness: Awaited<
    ReturnType<typeof createPostgresIntegrationHarness<typeof schema>>
  >;

  beforeAll(async () => {
    harness = await createPostgresIntegrationHarness({ schema });
    const { db } = harness;

    await db.insert(schema.user).values({
      id: 'org-user',
      name: 'Org',
      email: 'org@example.com',
    });
    const [address] = await db
      .insert(schema.address)
      .values({
        city: 'Gdańsk',
        street: 'Długa',
        building: '1',
        zipCode: '80-001',
      })
      .returning();
    const [organization] = await db
      .insert(schema.organization)
      .values({
        userId: 'org-user',
        name: 'Schronisko "Promyk"',
        krs: '0000000000',
        mainAddressId: address.id,
        phoneNumber: '+48000000000',
        createdAt: day(1),
        updatedAt: day(1),
      })
      .returning();

    const addNeed = async (
      requestedItem: string,
      createdAt: Date,
      statuses: string[],
    ) => {
      const [need] = await db
        .insert(schema.need)
        .values({
          organizationId: organization.id,
          deliveryAddressId: address.id,
          description: requestedItem,
          beneficiaryName: 'Beneficiary',
          requestedItem,
          createdAt,
          updatedAt: createdAt,
        })
        .returning();

      for (const [index, toStatus] of statuses.entries()) {
        await db.insert(schema.needStatusHistory).values({
          needId: need.id,
          toStatus,
          changedByUserId: 'org-user',
          changedAt: day(10 + index),
        });
      }
    };

    await addNeed('older', day(2), ['ACTIVE']);
    await addNeed('reopened', day(3), ['ACTIVE', 'BOOKED', 'ACTIVE']);
    await addNeed('booked', day(4), ['ACTIVE', 'BOOKED']);
    await addNeed('without history', day(5), []);
  });

  afterAll(async () => {
    await harness?.dispose();
  });

  it('returns needs whose latest status is ACTIVE, newest first', async () => {
    const needs = await listActiveNeeds(harness.db, { limit: 10 });

    expect(needs.map((need) => need.requestedItem)).toEqual([
      'reopened',
      'older',
    ]);
    expect(needs[0]).toMatchObject({
      organizationName: 'Schronisko "Promyk"',
      priority: 'MEDIUM',
      priceInGrosze: null,
      deadline: null,
    });
  });

  it('respects the limit', async () => {
    await expect(
      listActiveNeeds(harness.db, { limit: 1 }),
    ).resolves.toHaveLength(1);
  });
});
