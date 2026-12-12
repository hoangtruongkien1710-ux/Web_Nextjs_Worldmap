// Các phần của trang chủ, dùng lại ở trang đích /tuyen-sinh.
import Link from "next/link";
import { ArrowRight, Building2, MapPin, Phone, School } from "lucide-react";
import { HeroShot, ImageBoxes, Section, Stack } from "@/components/blocks";
import { badges } from "@/data/badges";
import { purpose, reasons } from "@/data/content";
import { site } from "@/data/site";

export const more = (href: string, label: string) => (
  <p className="more">
    <Link href={href}>{label} <ArrowRight size={18} aria-hidden /></Link>
  </p>
);

export function Hero({ signup = "/lien-he#dang-ky" }: { signup?: string }) {
  return (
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
            <Link className="btn btn-gold btn-lg" href={signup}>Đăng ký tư vấn</Link>
            <a className="btn btn-line btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
          </div>
        </div>
        <HeroShot photos={["giao-vien-ban-ngu", "lop-thieu-nhi", "hai-ban-viet-bai"]} badges={badges.home} />
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <Section id="gioi-thieu">
      <div className="intro">
        <Stack ids={["toa-nha", "loi-vao"]} />
        <div>
          <p className="eyebrow">Về chúng tôi</p>
          <h2>WorldMap Edu</h2>
          <p className="intro-slogan">Cầu nối đến <em>tri thức</em> và <em>cơ hội</em></p>
          <p><strong>WorldMap Edu</strong> là hệ thống Trung tâm Ngoại ngữ &amp; Kỹ năng tại Bắc Ninh, chuyên cung cấp giải pháp đào tạo ngoại ngữ ứng dụng và kỹ năng làm việc thực tế – kết hợp giáo trình chuẩn hóa với công nghệ quản trị đào tạo hiện đại.</p>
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
  );
}

export function Why() {
  return (
    <Section id="vi-sao" title="Vì sao chọn WorldMap Edu" sub="Ngoại ngữ không chỉ là một môn học, mà là chiếc cầu nối mở ra tri thức, văn hóa và cơ hội.">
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
  );
}

export function Partners() {
  return (
    <Section id="hop-tac" title="Hợp tác cùng WorldMap">
      <ImageBoxes
        cols={2}
        items={[
          { photo: "lop-tieng-trung", icon: Building2, title: "Doanh nghiệp", points: ["Đào tạo tiếng Trung cho nhân sự", "Học tại nhà máy hoặc tại trung tâm", "Lịch theo ca kíp"], href: "/hop-tac/doanh-nghiep", cta: "Xem chương trình" },
          { photo: "lop-thieu-nhi", icon: School, title: "Trường học và giáo viên", points: ["Tiếng Anh tăng cường tại trường", "Giáo viên mở lớp tại WorldMap", "Workshop, trại hè"], href: "/hop-tac/truong-hoc", cta: "Xem mô hình hợp tác" },
        ]}
      />
    </Section>
  );
}
