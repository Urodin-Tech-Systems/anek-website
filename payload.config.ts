import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { Users } from "./cms/collections/Users.ts";
import { Media } from "./cms/collections/Media.ts";
import { Projects } from "./cms/collections/Projects.ts";
import { Services } from "./cms/collections/Services.ts";
import { Team } from "./cms/collections/Team.ts";
import { Testimonials } from "./cms/collections/Testimonials.ts";
import { Enquiries } from "./cms/collections/Enquiries.ts";
import { CompanyInfo } from "./cms/globals/CompanyInfo.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: "â€” Anek Construction CMS" },
  },
  collections: [Users, Media, Projects, Services, Team, Testimonials, Enquiries],
  globals: [CompanyInfo],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI ?? "" },
  }),
  sharp,
  routes: { admin: "/admin" },
});
