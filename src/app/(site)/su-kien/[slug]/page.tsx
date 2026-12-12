import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { CtaBand, ImageBoxes, PageHero, Photo, Section } from "@/components/blocks";
import JsonLd from "@/components/JsonLd";
import { img } from "@/data/images";
import { getPosts } from "@/lib/content";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

// Đọc bài mỗi lần mở trang: đăng trong /admin là thấy ngay.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = (await getPosts()).find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/su-kien/${p.slug}` },
    openGraph: { images: img(p.cover).src },
  };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const posts = await getPosts();
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== p.slug);

  return (
    <>
      <PageHero title={p.title} lead={p.date ?? p.summary} crumbs={[{ href: "/su-kien", label: "Sự kiện" }]} />
      <Section>
        <div className="post-grid">
          <article className="article">
            {p.content && <RichText data={p.content} className="rich" />}
            {p.photos.map((id) => <Photo key={img(id).src} id={id} sizes="(max-width: 960px) 95vw, 760px" />)}
          </article>
          <aside className="latest" aria-labelledby="bai-moi">
            <h2 id="bai-moi">Bài mới nhất</h2>
            <ul>
              {others.slice(0, 5).map((x) => (
                <li key={x.slug}>
                  <Link href={`/su-kien/${x.slug}`}>
                    <Photo id={x.cover} sizes="160px" />
                    <span>{x.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
      {others.length > 0 && <Section>
        <p className="eyebrow">Sự kiện</p>
        <div className="section-head"><h2>Bài viết liên quan</h2></div>
        <ImageBoxes
          items={others.slice(0, 3).map((x) => ({ photo: x.cover, icon: CalendarDays, title: x.title, text: x.summary, href: `/su-kien/${x.slug}`, cta: "Xem bài viết" }))}
        />
      </Section>}
      <CtaBand />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            ["Trang chủ", "/"],
            ["Sự kiện", "/su-kien"],
            [p.title, `/su-kien/${p.slug}`],
          ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: new URL(path, site.url).href })),
        }}
      />
      <JsonLd
        data={{
          "@type": "Article",
          headline: p.title,
          description: p.summary,
          image: new URL(img(p.cover).src, site.url).href,
          datePublished: p.isoDate,
          publisher: { "@type": "Organization", name: site.name },
        }}
      />
    </>
  );
}
