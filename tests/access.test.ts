import { describe, expect, it } from "vitest";
import { canDelete, canManageUsers, isAdmin, isEditorOrAdmin, publishedOnlyWhere } from "@/lib/access";

describe("role checks", () => {
  it("admin has full privileges", () => {
    const u = { role: "admin" };
    expect(isAdmin(u)).toBe(true);
    expect(isEditorOrAdmin(u)).toBe(true);
    expect(canManageUsers(u)).toBe(true);
    expect(canDelete(u)).toBe(true);
  });
  it("editor can edit content but cannot manage users or delete", () => {
    const u = { role: "editor" };
    expect(isEditorOrAdmin(u)).toBe(true);
    expect(isAdmin(u)).toBe(false);
    expect(canManageUsers(u)).toBe(false);
    expect(canDelete(u)).toBe(false);
  });
  it("anonymous visitors are not staff", () => {
    expect(isEditorOrAdmin(null)).toBe(false);
    expect(isAdmin(undefined)).toBe(false);
  });
  it("public reads are constrained to published records", () => {
    expect(publishedOnlyWhere(null)).toEqual({ published: { equals: true } });
    expect(publishedOnlyWhere({ role: "editor" })).toBe(true);
    expect(publishedOnlyWhere({ role: "admin" })).toBe(true);
  });
});
