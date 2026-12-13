import "server-only";
import { company as defaultCompany, projects as defaultProjects, services as defaultServices, team as defaultTeam, testimonials as defaultTestimonials } from "./content/defaults";
import type { ProjectDef, ServiceDef, TeamDef } from "./content/defaults";

/**
 * Content is served from Payload/PostgreSQL when the database is reachable.
 * The checked-in defaults mirror the seed data so the site still builds and
 * renders in environments without a database (documented fallback, not a mock).
 */
async function payloadData() {
  const { getPayload } = await import("payload");
  const config = (await import("@/payload.config")).default;
  return getPayload({ config });
}

type MediaLike = string | { url?: string | null; alt?: string | null } | null | undefined;
const mediaUrl = (m: MediaLike, fallback: string) =>
  typeof m === "string" ? m : (m?.url ?? fallback);

export async function getCompany() {
  try {
    const payload = await payloadData();
    const g = await payload.findGlobal({ slug: "company-info", overrideAccess: true });
    if (g && typeof g === "object" && "name" in g && g.name) {
      const phones = Array.isArray((g as { phones?: { number?: string }[] }).phones)
        ? ((g as { phones: { number?: string }[] }).phones.map((p) => p.number ?? "").filter(Boolean))
        : [];
      return {
        ...defaultCompany,
        name: String(g.name),
        tagline: String(g.tagline ?? defaultCompany.tagline),
        founded: Number(g.founded ?? defaultCompany.founded),
        registration: String(g.registration ?? defaultCompany.registration),
        mission: String(g.mission ?? defaultCompany.mission),
        vision: String(g.vision ?? defaultCompany.vision),
        address: String(g.address ?? defaultCompany.address),
        email: String(g.email ?? defaultCompany.email),
        hours: String(g.hours ?? defaultCompany.hours),
        phones: phones.length ? phones : defaultCompany.phones,
        latitude: Number(g.latitude ?? defaultCompany.latitude),
        longitude: Number(g.longitude ?? defaultCompany.longitude),
      };
    }
  } catch { /* fall back to defaults */ }
  return defaultCompany;
}

export async function getServices(): Promise<ServiceDef[]> {
  try {
    const payload = await payloadData();
    const res = await payload.find({ collection: "services", where: { published: { equals: true } }, sort: "order", limit: 100, overrideAccess: true });
    if (res.docs.length) {
      return res.docs.map((d) => ({
        slug: String(d.slug), title: String(d.title), short: String(d.short), description: String(d.description),
        includes: (Array.isArray(d.includes) ? d.includes : []).map((i: { item?: string } | string) => (typeof i === "string" ? i : i.item ?? "")),
        image: mediaUrl(d.image as MediaLike, "/images/services/civil.svg"),
        imageAlt: typeof d.image === "object" && d.image ? String((d.image as { alt?: string }).alt ?? d.title) : String(d.title),
        order: Number(d.order ?? 0), published: true,
      }));
    }
  } catch { /* fallback */ }
  return defaultServices;
}

export async function getProjects(): Promise<ProjectDef[]> {
  try {
    const payload = await payloadData();
    const res = await payload.find({ collection: "projects", where: { published: { equals: true } }, sort: "order", limit: 100, overrideAccess: true });
    if (res.docs.length) {
      const fallbackBySlug = new Map(defaultProjects.map((p) => [p.slug, p]));
      return res.docs.map((d) => {
        const fb = fallbackBySlug.get(String(d.slug));
        return {
          slug: String(d.slug), title: String(d.title), category: String(d.category),
          status: d.status === "ongoing" ? "ongoing" as const : "completed" as const,
          location: String(d.location), client: d.client ? String(d.client) : undefined,
          summary: String(d.summary), description: String(d.description),
          scope: (Array.isArray(d.scope) ? d.scope : []).map((s: { item?: string } | string) => (typeof s === "string" ? s : s.item ?? "")).filter(Boolean),
          image: mediaUrl(d.image as MediaLike, fb?.image ?? "/images/projects/lwb-data-center.svg"),
          imageAlt: typeof d.image === "object" && d.image ? String((d.image as { alt?: string }).alt ?? d.title) : (fb?.imageAlt ?? String(d.title)),
          imageKind: d.imageKind === "photograph" ? "photograph" as const : "illustration" as const,
          featured: Boolean(d.featured), published: true,
        };
      });
    }
  } catch { /* fallback */ }
  return defaultProjects;
}

export async function getTeam(): Promise<TeamDef[]> {
  try {
    const payload = await payloadData();
    const res = await payload.find({ collection: "team-members", where: { published: { equals: true } }, sort: "order", limit: 100, overrideAccess: true });
    if (res.docs.length) {
      const fb = new Map(defaultTeam.map((t) => [t.name, t]));
      return res.docs.map((d) => ({
        name: String(d.name), role: String(d.role), bio: String(d.bio),
        image: mediaUrl(d.photo as MediaLike, fb.get(String(d.name))?.image ?? "/images/team/andy-koloko.svg"),
        order: Number(d.order ?? 0), published: true,
      }));
    }
  } catch { /* fallback */ }
  return defaultTeam;
}

export async function getTestimonials() {
  try {
    const payload = await payloadData();
    const res = await payload.find({ collection: "testimonials", where: { published: { equals: true }, approved: { equals: true } }, limit: 20, overrideAccess: true });
    if (res.docs.length) return res.docs.map((d) => ({ quote: String(d.quote), attribution: String(d.attribution) }));
  } catch { /* fallback */ }
  return defaultTestimonials.map((t) => ({ quote: t.quote, attribution: t.attribution }));
}
