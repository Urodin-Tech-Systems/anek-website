import "./load-local-env.ts";
import { getPayload } from "payload";
import config from "../payload.config.ts";

/**
 * Local-only test account helper (see docs/USER-ACCEPTANCE-TEST.md).
 * Reads ADMIN_* and EDITOR_* credentials from the environment (.env.local,
 * git-ignored). Creates the accounts if missing, otherwise resets their
 * password and role. Never hardcode real credentials here.
 */
async function ensure(
  payload: Awaited<ReturnType<typeof getPayload>>,
  label: string,
  name: string | undefined,
  emailRaw: string | undefined,
  password: string | undefined,
  role: "admin" | "editor",
) {
  const email = emailRaw?.trim().toLowerCase();
  if (!name || !email || !password || password.length < 12) {
    console.error(`Set ${label}_NAME, ${label}_EMAIL and ${label}_PASSWORD (min 12 characters).`);
    process.exit(1);
  }
  const found = await payload.find({
    collection: "users",
    where: { email: { equals: email } },
    overrideAccess: true,
  });
  if (role === "admin") process.env.ANEK_BOOTSTRAP_ADMIN = "1";
  if (found.docs[0]) {
    // Payload's Local API does not reliably re-hash a password on update,
    // so local test accounts are deleted and recreated cleanly instead.
    await payload.delete({
      collection: "users",
      id: found.docs[0].id,
      overrideAccess: true,
    });
    console.log(`${label} account reset (recreated): ${email} (${role})`);
  }
  await payload.create({
    collection: "users",
    data: { name, email, password, role },
    overrideAccess: true,
  });
  console.log(`${label} account ready: ${email} (${role})`);
}

async function main() {
  const payload = await getPayload({ config });
  await ensure(payload, "ADMIN", process.env.ADMIN_NAME, process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD, "admin");
  await ensure(payload, "EDITOR", process.env.EDITOR_NAME, process.env.EDITOR_EMAIL, process.env.EDITOR_PASSWORD, "editor");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
