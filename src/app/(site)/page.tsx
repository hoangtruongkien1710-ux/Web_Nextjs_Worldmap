import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Phone, School } from "lucide-react";
import { CampusList, ClassMoments, CtaBand, Faq, Head, HeroShot, ImageBoxes, PhotoSlider, ProgramCards, Section, Stack, StudentGrid } from "@/components/blocks";
import { badges } from "@/data/badges";
import { faqs, purpose, reasons } from "@/data/content";
import { site } from "@/data/site";

export const metadata = { alternates: { canonical: "/" } };

const more = (href: string, label: string) => (
  <p className="more">
    <Link href={href}>{label} <ArrowRight size={18} aria-hidden /></Link>
  </p>
);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="hero-kicker"><MapPin size={16} aria-hidden /> Trung tâm Ngoại ngữ & Kỹ năng tại Bắc Ninh</p>
            <h1>
              <span>WorldMap</span> <span>Edu</span>
            </h1>
            <p className="hero-slogan">
              Mở ra thế giới bằng <em>tiếng Anh</em> và <em>tiếng Trung</em>
            </p>
            <p className="hero-lead">
              Lộ trình rõ từng chặng cho bé từ 4 tuổi, học sinh luyện IELTS và người đi làm cần tiếng Trung.
            </p>
            <div className="actions">
              <Link className="btn btn-gold btn-lg" href="/lien-he#dang-ky">Đăng ký tư vấn</Link>
              <a className="btn btn-line btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
            </div>
          </div>
          <HeroShot photos={["giao-vien-ban-ngu", "lop-thieu-nhi", "hai-ban-viet-bai"]} badges={badges.home} />
        </div>
      </section>

      <Section>
        <div className="intro">
          <Stack ids={["toa-nha", "loi-vao"]} />
          <div>
            <p className="eyebrow">Về chúng tôi</p>
            <h2>WorldMap Edu</h2>
            <p className="intro-slogan">Cầu nối đến <em>tri thức</em> và <em>cơ hội</em></p>
            <p>Tại Bắc Ninh, WorldMap Edu đào tạo tiếng Anh và tiếng Trung ứng dụng cho trẻ em, học sinh và người đi làm, với giáo trình chuẩn hóa và lớp xếp theo bài kiểm tra đầu vào.</p>
            {purpose.map((x) => (
              <div key={x.label} className="intro-box">
                <h3>{x.label}</h3>
                <p>{x.text}</p>
              </div>
            ))}
            {more("/gioi-thieu", "Tìm hiểu về trung tâm")}
          </div>
        </div>
      </Section>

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

      <Section title="Vì sao chọn WorldMap Edu" sub="Ngoại ngữ không chỉ là một môn học, mà là chiếc cầu nối mở ra tri thức, văn hóa và cơ hội.">
        <div className="about-grid">
          <figure className="video-frame">
            <video controls preload="none" poster="/assets/tru-so.webp" playsInline aria-label="Video giới thiệu trung tâm WorldMap Edu">
              <source src="/assets/video.mp4" type="video/mp4" />
            </video>
            <figcaption>Một vòng quanh trung tâm trong 20 giây</figcaption>
          </figure>
          <ul className="reasons">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={26} aria-hidden />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        {more("/gioi-thieu", "Tìm hiểu về trung tâm")}
      </Section>

      <ClassMoments />

      <Section title="Một ngày ở WorldMap" sub="Những khoảnh khắc thật tại các lớp học.">
        <PhotoSlider label="Hình ảnh lớp học" ids={["lop-thieu-nhi", "hai-ban-viet-bai", "lop-nghe-gop-y", "co-giao-va-be", "lop-nguoi-lon", "loi-vao"]} />
      </Section>

      <Section title="Hợp tác cùng WorldMap">
        <ImageBoxes
          cols={2}
          items={[
            { photo: "lop-tieng-trung", icon: Building2, title: "Doanh nghiệp", points: ["Đào tạo tiếng Trung cho nhân sự", "Học tại nhà máy hoặc tại trung tâm", "Lịch theo ca kíp"], href: "/hop-tac/doanh-nghiep", cta: "Xem chương trình" },
            { photo: "lop-thieu-nhi", icon: School, title: "Trường học và giáo viên", points: ["Tiếng Anh tăng cường tại trường", "Giáo viên mở lớp tại WorldMap", "Workshop, trại hè"], href: "/hop-tac/truong-hoc", cta: "Xem mô hình hợp tác" },
          ]}
        />
      </Section>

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
