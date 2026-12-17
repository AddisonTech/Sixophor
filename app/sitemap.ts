import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { industries } from "@/lib/industries";
import { entries, pathFor } from "@/lib/field-notes";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/plan",
    "/grader",
    "/resources",
    ...Object.keys(industries).map((slug) => "/" + slug),
    ...entries.map(pathFor),
  ].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
