import { desc, eq, getTableColumns } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

import * as schema from '../schema';

const { need, needStatusHistory, organization } = schema;

// The database is a parameter because importing `../index` resolves the
// connection URL, which throws wherever no database is configured.
export function listActiveNeeds(
  database: NodePgDatabase<typeof schema>,
  { limit }: { limit: number },
) {
  const latestStatus = database
    .selectDistinctOn([needStatusHistory.needId], {
      needId: needStatusHistory.needId,
      status: needStatusHistory.toStatus,
    })
    .from(needStatusHistory)
    .orderBy(
      needStatusHistory.needId,
      desc(needStatusHistory.changedAt),
      desc(needStatusHistory.id),
    )
    .as('latest_status');

  const { id, requestedItem, photo, priority, priceInGrosze, deadline } =
    getTableColumns(need);

  return database
    .select({
      id,
      requestedItem,
      photo,
      priority,
      priceInGrosze,
      deadline,
      createdAt: need.createdAt,
      organizationName: organization.name,
    })
    .from(need)
    .innerJoin(organization, eq(organization.id, need.organizationId))
    .innerJoin(latestStatus, eq(latestStatus.needId, need.id))
    .where(eq(latestStatus.status, 'ACTIVE'))
    .orderBy(desc(need.createdAt), desc(need.id))
    .limit(limit);
}

export type ActiveNeed = Awaited<ReturnType<typeof listActiveNeeds>>[number];
