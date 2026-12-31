/**
 * The two roles, and the access rules built on them.
 *
 * superAdmin: Adedimola. Everything, including user accounts.
 * admin:      Derick. All content and settings, but no user accounts.
 *
 * The role is saved in the login token, so these checks need no database query.
 */
import type { Access, FieldAccess, PayloadRequest } from 'payload'

export const ROLES = ['superAdmin', 'admin'] as const
export type Role = (typeof ROLES)[number]

// Broad on purpose: Payload uses different user types on the server and in the admin.
type MaybeUser = object | null | undefined

function hasRole(user: MaybeUser, role: Role): boolean {
  return Boolean(user && 'role' in user && user.role === role)
}

export function isSuperAdmin(user: MaybeUser): boolean {
  return hasRole(user, 'superAdmin')
}

export function isEditor(user: MaybeUser): boolean {
  return isSuperAdmin(user) || hasRole(user, 'admin')
}

export function canUseAdminPanel({ req }: { req: PayloadRequest }): boolean {
  return isEditor(req.user)
}

export const editorsOnly: Access = ({ req }) => isEditor(req.user)

export const superAdminOnly: Access = ({ req }) => isSuperAdmin(req.user)

export const superAdminOnlyField: FieldAccess = ({ req }) => isSuperAdmin(req.user)

export const nobody: Access = () => false

/** Admins may see and update their own account; superAdmin may do so for everyone. */
export const superAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (isSuperAdmin(req.user)) return true
  return { id: { equals: req.user.id } }
}

/** superAdmin may delete anyone but themselves, so the site can't lose its only owner. */
export const superAdminExceptSelf: Access = ({ req }) => {
  if (!req.user || !isSuperAdmin(req.user)) return false
  return { id: { not_equals: req.user.id } }
}
