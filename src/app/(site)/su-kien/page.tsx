import { CalendarDays } from "lucide-react";
import { CtaBand, ImageBoxes, PageHero, Section } from "@/components/blocks";
import { getPosts } from "@/lib/content";

// Đọc bài mỗi lần mở trang: đăng trong /admin là thấy ngay.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Sự kiện, khai giảng và tin mới",
  description: "Khai giảng, hoạt động lớp học, ngoại khóa và tin mới từ trung tâm ngoại ngữ WorldMap Edu tại Bắc Ninh. Xem lịch khai giảng và hoạt động mới nhất.",
  alternates: { canonical: "/su-kien" },
};

export default async function Events() {
  const posts = await getPosts();
  return (
    <>
      <PageHero title="Sự kiện" lead="Khai giảng, hoạt động lớp học và tin mới từ WorldMap Edu." />
      <Section>
        {posts.length === 0 && <p>Chưa có bài viết nào.</p>}
        <ImageBoxes
          items={posts.map((p) => ({ photo: p.cover, icon: CalendarDays, title: p.title, text: p.date ? `${p.date} · ${p.summary}` : p.summary, href: `/su-kien/${p.slug}`, cta: "Xem bài viết" }))}
        />
      </Section>
      <CtaBand />
    </>
  );
}
