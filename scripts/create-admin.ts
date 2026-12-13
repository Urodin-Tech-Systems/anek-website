import "./load-local-env.ts";
import { getPayload } from "payload";
import config from "../payload.config.ts";

async function main() {
  const name = process.env.ADMIN_NAME?.trim();
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!name || !email || password.length < 12) {
    console.error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (min 12 characters) in the environment.");
    process.exit(1);
  }
  process.env.ANEK_BOOTSTRAP_ADMIN = "1";
  const payload = await getPayload({ config });
  const existing = await payload.find({ collection: "users", where: { email: { equals: email } }, overrideAccess: true });
  if (existing.docs[0]) { console.error("A user with that email already exists; refusing to overwrite."); process.exit(1); }
  await payload.create({ collection: "users", data: { name, email, password, role: "admin" }, overrideAccess: true });
  console.log(`Administrator created for ${email}. Sign in at /admin - unset ADMIN_PASSWORD afterwards.`);
  process.exit(0);
}
main().catch((err) => { console.error(err); process.exit(1); });
