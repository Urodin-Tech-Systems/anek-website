import type { Metadata } from "next";
import config from "@payload-config";
import { generatePageMetadata, RootPage } from "@payloadcms/next/views";
import { importMap } from "../importMap.js";

type Args = {
  params: Promise<{ segments: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] }>;
};

export function generateMetadata(args: Args): Promise<Metadata> {
  return generatePageMetadata({ config, params: args.params, searchParams: args.searchParams });
}

export default function Page(args: Args) {
  return RootPage({ config, importMap, params: args.params, searchParams: args.searchParams });
}
