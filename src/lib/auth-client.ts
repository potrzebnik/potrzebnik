import { adminClient } from 'better-auth/client/plugins';
import { createAuthClient } from 'better-auth/react';

import { adminPluginAccess } from './auth-permissions';

export const authClient = createAuthClient({
  plugins: [adminClient(adminPluginAccess)],
});
