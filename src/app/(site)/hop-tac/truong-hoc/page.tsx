import { FileDown, Phone } from "lucide-react";
import { CtaBand, Features, ImageBoxes, PageHero, PhotoSlider, PriceTable, Section, Stack, Steps } from "@/components/blocks";
import { badges } from "@/data/badges";
import { compare, pillars, profilePdf, schoolCertificate, schoolModels, schoolProcess, schoolPrograms, schoolSupport, schoolTagline, teacherStandard } from "@/data/partners";
import { site } from "@/data/site";

export const metadata = {
  title: "Hợp tác tiếng Anh với trường học, giáo viên",
  description: "Liên kết tiếng Anh tăng cường tại trường mầm non, tiểu học, THCS; giáo viên mở lớp tại WorldMap; workshop, trại hè. Giáo viên mở lớp sau 1–2 tuần kể từ khi ký.",
  alternates: { canonical: "/hop-tac/truong-hoc" },
};

// Thứ tự các mục theo phần B của hồ sơ năng lực (trang 12–14).
export default function Schools() {
  return (
    <>
      <PageHero title="Hợp tác đào tạo & phát triển chương trình tiếng Anh" lead={schoolTagline} photos={["loi-vao", "co-giao-va-be", "lop-thieu-nhi"]} badges={badges.truongHoc} crumbs={[{ href: "/hop-tac", label: "Hợp tác" }]}>
        <a className="btn btn-gold btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
        <a className="btn btn-line btn-lg" href={profilePdf} download><FileDown size={18} aria-hidden /> Hồ sơ năng lực</a>
      </PageHero>

      <Section title="4 trụ cột giá trị cho đối tác">
        <Features items={pillars} />
      </Section>

      <Section title="Hệ thống chương trình tiếng Anh">
        <div className="about-grid">
          <Stack ids={["lop-thieu-nhi", "co-giao-va-be"]} />
          <div className="room-list">
            {schoolPrograms.map((p) => (
              <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="3 mô hình hợp tác linh hoạt">
        <ImageBoxes items={schoolModels} />
      </Section>

      <Section title="WorldMap hỗ trợ vận hành từ A–Z">
        <Features items={schoolSupport} />
        <p className="callout">{teacherStandard}</p>
      </Section>

      <Section title="Tự mở lớp hay hợp tác?">
        <div className="panel">
          <PriceTable table={{ title: "So sánh cho giáo viên", columns: ["Tiêu chí", "Tự mở lớp / Tự triển khai", "Hợp tác cùng WorldMap Edu"], rows: compare }} />
        </div>
      </Section>

      <Section title="Quy trình triển khai 4 bước">
        <Steps items={schoolProcess} />
        <p className="callout">{schoolCertificate}</p>
      </Section>

      <Section title="Học cùng WorldMap">
        <PhotoSlider label="Lớp học" ids={["lop-thieu-nhi", "co-giao-dung-lop", "giao-vien-ban-ngu", "nhan-chung-nhan"]} />
      </Section>
      <CtaBand title="Mời thầy cô và nhà trường trao đổi" text="Gọi để hẹn lịch gặp và xem phòng học." />
    </>
  );
}
