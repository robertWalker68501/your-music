export const roles = ["USER", "MUSICIAN", "BAND_ADMIN", "MODERATOR", "ADMIN"] as const;

export type UserRole = (typeof roles)[number];

const roleRank: Record<UserRole, number> = {
  USER: 0,
  MUSICIAN: 1,
  BAND_ADMIN: 2,
  MODERATOR: 3,
  ADMIN: 4,
};

export function hasRole(userRole: UserRole | null | undefined, minimumRole: UserRole) {
  if (!userRole) {
    return false;
  }

  return roleRank[userRole] >= roleRank[minimumRole];
}

export function canModerate(userRole: UserRole | null | undefined) {
  return hasRole(userRole, "MODERATOR");
}

export function canAdmin(userRole: UserRole | null | undefined) {
  return hasRole(userRole, "ADMIN");
}
