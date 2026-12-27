import { createAccessControl } from 'better-auth/plugins/access';

// The admin plugin's default `admin` role can also impersonate, delete users and set passwords.
// Admins here can only block accounts; widen this list when a feature needs more.
const accessControl = createAccessControl({
  user: ['ban'],
  session: ['revoke'],
});

export const adminPluginAccess = {
  ac: accessControl,
  roles: {
    admin: accessControl.newRole({ user: ['ban'], session: ['revoke'] }),
    user: accessControl.newRole({ user: [], session: [] }),
  },
};
