export type UserRole = "admin" | "editor";

export interface RoleUser {
  id?: string | number;
  role?: UserRole | string | null;
  email?: string | null;
}

export function isAdmin(user: RoleUser | null | undefined): boolean {
  return !!user && user.role === "admin";
}

export function isEditorOrAdmin(user: RoleUser | null | undefined): boolean {
  return !!user && (user.role === "admin" || user.role === "editor");
}

/** Public reads see only published records; staff see everything. */
export function publishedOnlyWhere(user: RoleUser | null | undefined) {
  if (isEditorOrAdmin(user)) return true;
  return { published: { equals: true } } as const;
}

export function canManageUsers(user: RoleUser | null | undefined): boolean {
  return isAdmin(user);
}

export function canDelete(user: RoleUser | null | undefined): boolean {
  return isAdmin(user);
}
