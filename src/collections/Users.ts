import type { CollectionConfig, FieldHook } from 'payload'

import {
  canUseAdminPanel,
  isSuperAdmin,
  ROLES,
  superAdminExceptSelf,
  superAdminOnly,
  superAdminOnlyField,
  superAdminOrSelf,
  type Role,
} from '@/access/roles'

const ONE_DAY_IN_SECONDS = 60 * 60 * 24
const TEN_MINUTES_IN_MILLISECONDS = 10 * 60 * 1000

const roleLabels: Record<Role, string> = {
  superAdmin: 'Super admin (everything, including user accounts)',
  admin: 'Admin (all content and settings)',
}

/**
 * The first account, made on Payload's "create first user" screen, becomes the
 * superAdmin. That screen only works while there are no users.
 */
const makeFirstUserSuperAdmin: FieldHook = async ({ value, operation, req }) => {
  if (operation !== 'create') return value
  const { totalDocs } = await req.payload.count({ collection: 'users', req })
  return totalDocs === 0 ? 'superAdmin' : value
}

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'User', plural: 'Users' },
  auth: {
    tokenExpiration: ONE_DAY_IN_SECONDS,
    maxLoginAttempts: 5,
    lockTime: TEN_MINUTES_IN_MILLISECONDS,
  },
  access: {
    admin: canUseAdminPanel,
    create: superAdminOnly,
    read: superAdminOrSelf,
    update: superAdminOrSelf,
    delete: superAdminExceptSelf,
    unlock: ({ req }) => isSuperAdmin(req.user),
  },
  admin: {
    group: 'Settings',
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    // Admins still reach their own account from the account menu.
    hidden: ({ user }) => !isSuperAdmin(user),
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 80 },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      saveToJWT: true,
      options: ROLES.map((role) => ({ value: role, label: roleLabels[role] })),
      access: { create: superAdminOnlyField, update: superAdminOnlyField },
      hooks: { beforeValidate: [makeFirstUserSuperAdmin] },
      admin: {
        position: 'sidebar',
        description: 'The very first account always becomes Super admin.',
      },
    },
  ],
}
