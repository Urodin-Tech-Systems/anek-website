import "./load-local-env.ts";
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config.ts";
import { company, projects, services, team } from "../lib/content/defaults.ts";
import type { Project } from "../payload-types.ts";

type Payload = Awaited<ReturnType<typeof getPayload>>;

async function media(payload: Payload, file: string, alt: string, credit: string) {
  const existing = await payload.find({ collection: "media", where: { filename: { equals: path.basename(file) } }, limit: 1, overrideAccess: true });
  if (existing.docs[0]) return existing.docs[0].id;
  const doc = await payload.create({
    collection: "media",
    data: { alt, credit },
    filePath: path.resolve(process.cwd(), "public", file.replace(/^\//, "")),
    overrideAccess: true,
  });
  return doc.id;
}

async function main() {
  const payload = await getPayload({ config });
  await payload.updateGlobal({
    slug: "company-info",
    data: {
      name: company.name, tagline: company.tagline, founded: company.founded, registration: company.registration,
      mission: company.mission, vision: company.vision, address: company.address,
      phones: company.phones.map((number) => ({ number })), email: company.email, hours: company.hours,
      latitude: company.latitude, longitude: company.longitude,
    },
    overrideAccess: true,
  });
  for (const s of services) {
    const image = await media(payload, s.image, s.imageAlt, "Anek original illustration");
    const found = await payload.find({ collection: "services", where: { slug: { equals: s.slug } }, overrideAccess: true });
    const data = { title: s.title, slug: s.slug, short: s.short, description: s.description, includes: s.includes.map((item) => ({ item })), image, order: s.order, published: s.published };
    if (found.docs[0]) await payload.update({ collection: "services", id: found.docs[0].id, data, overrideAccess: true });
    else await payload.create({ collection: "services", data, overrideAccess: true });
  }
  for (const p of projects) {
    const image = await media(payload, p.image, p.imageAlt, p.imageKind === "illustration" ? "Anek original illustration" : "Anek project photograph");
    const found = await payload.find({ collection: "projects", where: { slug: { equals: p.slug } }, overrideAccess: true });
    const data = { title: p.title, slug: p.slug, category: p.category as Project["category"], status: p.status, location: p.location, client: p.client, summary: p.summary, description: p.description, scope: p.scope.map((item) => ({ item })), image, imageKind: p.imageKind, featured: p.featured, published: p.published, order: 0 };
    if (found.docs[0]) await payload.update({ collection: "projects", id: found.docs[0].id, data, overrideAccess: true });
    else await payload.create({ collection: "projects", data, overrideAccess: true });
  }
  for (const t of team) {
    const photo = await media(payload, t.image, `${t.name} placeholder visual`, "Placeholder - replace with approved photograph");
    const found = await payload.find({ collection: "team-members", where: { name: { equals: t.name } }, overrideAccess: true });
    const data = { name: t.name, role: t.role, bio: t.bio, photo, order: t.order, published: t.published };
    if (found.docs[0]) await payload.update({ collection: "team-members", id: found.docs[0].id, data, overrideAccess: true });
    else await payload.create({ collection: "team-members", data, overrideAccess: true });
  }
  console.log("Seed complete: company info, services, projects, team.");
  process.exit(0);
}
main().catch((err) => { console.error(err); process.exit(1); });
