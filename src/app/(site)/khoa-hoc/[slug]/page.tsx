import { notFound } from "next/navigation";
import { Phone } from "lucide-react";
import { ContactAside, Faq, Features, ImageBoxes, PageHero, PhotoSlider, PosterRow, PriceTable, ProgramCards, Section, Stack, Steps, StudentGrid, Ticks, Head } from "@/components/blocks";
import { badges } from "@/data/badges";
import RegisterForm from "@/components/RegisterForm";
import { programs } from "@/data/courses";
import { courseBenefits, faqs, hskLesson, kidsActivities, kidsLearn } from "@/data/content";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => programs.map((p) => ({ slug: p.id }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = programs.find((x) => x.id === slug);
  if (!p) return {};
  return {
    title: `Khóa học ${p.name} tại Bắc Ninh`,
    description: `${p.summary} Học phí từ ${p.from}. Kiểm tra đầu vào, xếp lớp đúng trình độ. Hotline ${site.phone}.`,
    alternates: { canonical: `/khoa-hoc/${p.id}` },
  };
}

export default async function Course({ params }: Props) {
  const { slug } = await params;
  const p = programs.find((x) => x.id === slug);
  if (!p) notFound();

  return (
    <>
      <PageHero title={p.name} lead={p.summary} photos={[p.photo, ...p.stack]} badges={badges[p.id]} crumbs={[{ href: "/khoa-hoc", label: "Khóa học" }]}>
        <a className="btn btn-gold btn-lg" href="#dang-ky">Đăng ký học</a>
        <a className="btn btn-line btn-lg" href="#hoc-phi">Xem học phí</a>
        <a className="btn btn-line btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi tư vấn</a>
      </PageHero>

      <Section title={`Lộ trình ${p.name}`} sub={p.intro}>
        <div className="about-grid">
          <Ticks items={p.points} />
          <Stack ids={p.stack} />
        </div>
        <ol className="ladder" style={{ "--steps": p.ladder.length } as React.CSSProperties}>
          {p.ladder.map((s, i) => (
            <li key={s.title} style={{ "--i": i } as React.CSSProperties}>
              <span className="ladder-pin">{s.step}</span>
              <strong>{s.title}</strong>
              <small>{s.detail}</small>
            </li>
          ))}
        </ol>
      </Section>

      {p.id === "tieng-anh-tre-em" && (
        <Section title="Con học gì ở WorldMap?" sub="Chương trình Kids & Phonics: ngữ âm chuẩn, kể chuyện, trò chơi ngôn ngữ.">
          <ImageBoxes items={kidsLearn} />
          <h3 className="after-table">Hoạt động ngoại khóa</h3>
          <ul className="chip-cards">
            {kidsActivities.map(({ icon: Icon, title }) => (
              <li key={title}><Icon size={24} aria-hidden /> {title}</li>
            ))}
          </ul>
        </Section>
      )}

      <Section title="Học tại WorldMap được gì?">
        <Features cols={courseBenefits(p.id).length === 4 ? 4 : 3} items={courseBenefits(p.id)} />
      </Section>

      <Section id="hoc-phi" title="Học phí">
        <div className="panel price-grid">
          {p.tables.map((t) => <PriceTable key={t.title} table={t} />)}
          <ul className="notes">{p.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </Section>

      {p.id === "tieng-trung" && (
        <Section title="Một buổi học HSK diễn ra thế nào?">
          <Steps items={hskLesson} />
        </Section>
      )}

      {p.id === "ielts" && (
        <section className="section results">
          <div className="wrap">
            <Head title="Học viên đã đạt được" />
            <StudentGrid />
          </div>
        </section>
      )}

      <Section title="Hình ảnh lớp học">
        {/* Poster (ảnh đứng) bày cạnh nhau, ảnh chụp thì chạy slide. */}
        {p.id === "tieng-trung" ? (
          <PosterRow ids={p.gallery} />
        ) : (
          <PhotoSlider label={`Lớp ${p.name}`} ids={p.gallery} />
        )}
      </Section>

      <Section title="Câu hỏi thường gặp">
        <Faq items={faqs.filter((f) => f.for.includes(p.id))} />
      </Section>

      <section id="dang-ky" className="section signup">
        <div className="wrap signup-grid">
          <ContactAside title={`Đăng ký học ${p.name}`} text="Để lại số điện thoại, trung tâm gọi lại để hẹn kiểm tra trình độ và xếp lớp." />
          <RegisterForm course={p.name} key={p.id} />
        </div>
      </section>

      <Section title="Chương trình khác">
        <ProgramCards exclude={p.id} />
      </Section>
    </>
  );
}
