import { CampusList, ClassMoments, CtaBand, Faq, Head, PhotoSlider, ProgramCards, Section, StudentGrid } from "@/components/blocks";
import { Hero, Intro, more, Partners, Why } from "@/components/home";
import { faqs } from "@/data/content";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />

      <Intro />

      <Section title="Bạn muốn học gì?" sub="Mỗi chương trình có lộ trình và học phí riêng.">
        <ProgramCards />
      </Section>

      <section className="section results">
        <div className="wrap">
          <Head title="Học viên đã đạt được" sub="Kết quả IELTS của học sinh các trường THPT tại Bắc Ninh." />
          <StudentGrid />
          {more("/hoc-vien", "Xem hoạt động của học viên")}
        </div>
      </section>

      <Why />

      <ClassMoments />

      <Section title="Một ngày ở WorldMap" sub="Những khoảnh khắc thật tại các lớp học.">
        <PhotoSlider label="Hình ảnh lớp học" ids={["lop-thieu-nhi", "hai-ban-viet-bai", "lop-nghe-gop-y", "co-giao-va-be", "lop-nguoi-lon", "loi-vao"]} />
      </Section>

      <Partners />

      <Section title="Ba cơ sở tại Bắc Ninh" sub="Chọn nơi gần nhà hoặc gần chỗ làm.">
        <CampusList />
      </Section>

      <Section title="Câu hỏi thường gặp">
        <Faq items={faqs.slice(0, 4)} />
        {more("/lien-he", "Hỏi trung tâm điều khác")}
      </Section>

      <CtaBand />
    </>
  );
}
