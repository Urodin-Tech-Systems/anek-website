import config from "@payload-config";
import { GRAPHQL_PLAYGROUND_GET, GRAPHQL_POST } from "@payloadcms/next/routes";

export const GET = (req: Request) => GRAPHQL_PLAYGROUND_GET(config)(req);
export const POST = (req: Request) => GRAPHQL_POST(config)(req);
