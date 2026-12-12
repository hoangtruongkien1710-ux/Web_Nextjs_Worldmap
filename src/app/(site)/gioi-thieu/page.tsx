import Link from "next/link";
import { BadgeCheck, FileText, ShieldCheck } from "lucide-react";
import { CampusList, CtaBand, Features, Photo, PhotoSlider, Section } from "@/components/blocks";
import { purpose } from "@/data/content";
import { campuses, site } from "@/data/site";

export const metadata = {
  title: "Giới thiệu trung tâm ngoại ngữ tại Bắc Ninh",
  description: "WorldMap Edu là hệ thống trung tâm ngoại ngữ và kỹ năng tại Bắc Ninh: tầm nhìn, sứ mệnh, pháp lý, ban lãnh đạo, đội ngũ giáo viên và cơ sở vật chất.",
  alternates: { canonical: "/gioi-thieu" },
};

const leaders = [
  { photo: "lanh-dao-tuyen" as const, name: "Ông Dương Văn Tuyến", role: "Chủ tịch Hội đồng Thành viên", text: "Định hướng chiến lược hệ sinh thái giáo dục, mở rộng mạng lưới hợp tác doanh nghiệp – trường học, đầu tư cơ sở vật chất và công nghệ giảng dạy." },
];

export default function About() {
  return (
    <>
      <section className="about-hero">
        <Photo id="lop-tieng-trung" sizes="100vw" priority />
        <div className="wrap">
          <nav className="crumbs" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link>
            <span aria-current="page">Giới thiệu</span>
          </nav>
          <p className="eyebrow">Về chúng tôi</p>
          <h1>Giới thiệu WorldMap Edu</h1>
          <p>Hệ thống trung tâm ngoại ngữ và kỹ năng tại Bắc Ninh, đào tạo ngoại ngữ ứng dụng với giáo trình chuẩn hóa và công nghệ quản trị đào tạo hiện đại.</p>
        </div>
      </section>

      <Section>
        <div className="who">
          <div>
            <p className="eyebrow">Chúng tôi là ai</p>
            <h2>Công ty TNHH <span>World Map Việt Nam</span></h2>
            {/* Nguyên văn hồ sơ năng lực, trang 2. */}
            <p><strong>WorldMap Edu</strong> là hệ thống Trung tâm Ngoại ngữ &amp; Kỹ năng tại Bắc Ninh, chuyên cung cấp giải pháp đào tạo ngoại ngữ ứng dụng và kỹ năng làm việc thực tế – kết hợp giáo trình chuẩn hóa với công nghệ quản trị đào tạo hiện đại.</p>
            <p>Chúng tôi tin ngoại ngữ không chỉ là một môn học, mà là <strong>chiếc cầu nối</strong> mở ra tri thức, văn hóa và cơ hội – cho thế hệ trẻ bước ra thế giới, và cho người lao động bứt phá trong sự nghiệp.</p>
            <dl className="info">
              <div><dt>Tên trung tâm</dt><dd>{site.fullName}</dd></div>
              <div><dt>Mã số thuế</dt><dd>{site.taxCode}</dd></div>
              <div><dt>Địa chỉ</dt><dd>{campuses[0].address}</dd></div>
              <div><dt>Chương trình</dt><dd>Tiếng Anh và tiếng Trung</dd></div>
            </dl>
          </div>
          <div className="framed">
            <PhotoSlider label="Hình ảnh trung tâm" ids={["loi-vao", "tru-so", "toa-nha", "co-giao-dung-lop", "nhan-chung-nhan"]} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="center-head">
          <p className="eyebrow">Ban lãnh đạo</p>
          <h2>Lãnh đạo dẫn dắt WorldMap Edu</h2>
        </div>
        <div className="partner-grid leaders">
          {leaders.map((l) => (
            <article key={l.name} className="leader">
              <Photo id={l.photo} sizes="(max-width: 740px) 90vw, 420px" />
              <h3>{l.name}</h3>
              <p className="leader-role">{l.role}</p>
              <p>{l.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mv">
          {purpose.map(({ icon: Icon, label, text }) => (
            <article key={label}>
              <span><Icon size={28} aria-hidden /></span>
              <p className="eyebrow">{label}</p>
              <p className="mv-text">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Pháp lý minh bạch" sub={`${site.company} · Mã số thuế ${site.taxCode}`}>
        <Features
          cols={3}
          items={[
            { icon: BadgeCheck, title: "Tư cách hoạt động hợp pháp", text: "Giấy chứng nhận đăng ký doanh nghiệp. Giấy phép hoạt động đào tạo ngoại ngữ do Sở GD&ĐT tỉnh Bắc Ninh cấp." },
            { icon: FileText, title: "Hợp đồng và tài chính chuẩn mực", text: "Ký hợp đồng đào tạo, hợp đồng liên kết, thỉnh giảng rõ quyền lợi, trách nhiệm. Xuất hóa đơn hợp lệ, hạch toán chi phí minh bạch." },
            { icon: ShieldCheck, title: "Bảo mật", text: "Bảo mật tài liệu, quy trình nội bộ của đối tác." },
          ]}
        />
      </Section>

      <Section title="Phòng học" sub="Trang bị TV tương tác, học liệu trực quan và phần mềm quản lý lớp học.">
        <div className="about-grid">
          <PhotoSlider label="Phòng học" ids={["co-giao-dung-lop", "lop-tieng-trung", "lop-thieu-nhi", "lop-nghe-gop-y"]} />
          <div className="room-list">
            <div><h3>Phòng Standard · 15–20m²</h3><p>8–10 học viên. Nhỏ gọn, giàu tương tác, hợp lớp nhóm nhỏ, phonics, luyện nói.</p></div>
            <div><h3>Phòng Premium · 20–25m²</h3><p>12–15 học viên. Không gian lớn, hợp lớp doanh nghiệp, luyện thi HSK, Cambridge, IELTS.</p></div>
          </div>
        </div>
      </Section>

      <Section title="Xem trung tâm">
        <figure className="video-frame video-center">
          <video controls preload="none" poster="/assets/nhan-chung-nhan.webp" playsInline aria-label="Video giới thiệu trung tâm WorldMap Edu">
            <source src="/assets/video.mp4" type="video/mp4" />
          </video>
          <figcaption>Một vòng quanh trung tâm trong 20 giây</figcaption>
        </figure>
      </Section>

      <Section title="Ba cơ sở tại Bắc Ninh">
        <CampusList />
      </Section>
      <CtaBand title="Đến thăm trung tâm" text="Gọi trước để chúng tôi đón bạn tại cơ sở gần nhất." />
    </>
  );
}
