import type { Access } from "payload";
import { isAdmin, isEditorOrAdmin, publishedOnlyWhere } from "../lib/access.ts";

export const staffOnly: Access = ({ req: { user } }) => isEditorOrAdmin(user);
export const adminOnly: Access = ({ req: { user } }) => isAdmin(user);
export const publicPublished: Access = ({ req: { user } }) => publishedOnlyWhere(user);
export const anyone: Access = () => true;
