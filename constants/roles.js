/**
 * User role constants
 */

export const ROLES = {
  ADMIN: 'admin',
  STUDENT: 'student',
};

export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    'view_all_members',
    'view_revenue',
    'manage_organizations',
    'approve_payments',
  ],
  [ROLES.STUDENT]: [
    'view_own_transactions',
    'make_payment',
    'view_profile',
  ],
};

/**
 * Check if user has permission
 */
export function hasPermission(role, permission) {
  return ROLE_PERMISSIONS[role]?.includes(permission) || false;
}

/**
 * Get role display name
 */
export function getRoleDisplayName(role) {
  const displayNames = {
    [ROLES.ADMIN]: 'Administrator',
    [ROLES.STUDENT]: 'Student',
  };
  return displayNames[role] || role;
}
