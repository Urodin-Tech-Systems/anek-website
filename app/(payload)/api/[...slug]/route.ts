import config from "@payload-config";
import { REST_DELETE, REST_GET, REST_OPTIONS, REST_PATCH, REST_POST, REST_PUT } from "@payloadcms/next/routes";

export const GET = (req: Request, { params }: { params: Promise<{ slug: string[] }> }) =>
  REST_GET(config)(req, { params });
export const POST = (req: Request, { params }: { params: Promise<{ slug: string[] }> }) =>
  REST_POST(config)(req, { params });
export const PUT = (req: Request, { params }: { params: Promise<{ slug: string[] }> }) =>
  REST_PUT(config)(req, { params });
export const PATCH = (req: Request, { params }: { params: Promise<{ slug: string[] }> }) =>
  REST_PATCH(config)(req, { params });
export const DELETE = (req: Request, { params }: { params: Promise<{ slug: string[] }> }) =>
  REST_DELETE(config)(req, { params });
export const OPTIONS = (req: Request, { params }: { params: Promise<{ slug: string[] }> }) =>
  REST_OPTIONS(config)(req, { params });
