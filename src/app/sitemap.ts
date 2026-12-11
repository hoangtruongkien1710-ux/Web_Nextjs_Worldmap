import type { MetadataRoute } from "next";
import { programs } from "@/data/courses";
import { getPosts } from "@/lib/content";
import { nav, site } from "@/data/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...nav.map((n) => n.href),
    ...programs.map((p) => `/khoa-hoc/${p.id}`),
    ...posts.map((p) => `/su-kien/${p.slug}`),
    "/hop-tac/doanh-nghiep",
    "/hop-tac/truong-hoc",
    "/tuyen-sinh",
    "/chinh-sach-bao-mat",
  ].map((path) => ({ url: new URL(path, site.url).href }));
}
