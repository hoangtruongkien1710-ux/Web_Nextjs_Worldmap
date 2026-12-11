// Đọc bài viết do trung tâm đăng trong /admin.
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import type { Img } from "@/data/images";
import type { Media, Post } from "@/payload-types";

const toImg = (m: number | Media | null | undefined): Img | null =>
  m && typeof m === "object" && m.url ? { src: m.url, w: m.width ?? 1200, h: m.height ?? 900, alt: m.alt } : null;

const day = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" });

const toPost = (d: Post) => ({
  slug: d.slug ?? String(d.id),
  title: d.title,
  summary: d.summary,
  // Ảnh bị xóa khỏi thư viện thì dùng ảnh trụ sở.
  cover: toImg(d.cover) ?? ("tru-so" as const),
  date: d.date ? day.format(new Date(d.date)) : undefined,
  isoDate: d.date?.slice(0, 10),
  content: d.content,
  photos: (d.photos ?? []).map(toImg).filter((x) => x !== null),
});

// Bài mới đứng trước. Bản nháp không hiện.
export const getPosts = cache(async () => {
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection: "posts",
    where: { _status: { equals: "published" } },
    sort: ["-date", "-createdAt"],
    pagination: false,
    depth: 1,
  });
  return docs.map(toPost);
});
