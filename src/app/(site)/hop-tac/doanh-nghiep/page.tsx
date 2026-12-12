import { FileDown, Phone } from "lucide-react";
import { CtaBand, Features, ImageBoxes, PageHero, PhotoSlider, PriceTable, Section, Stack, Steps, Ticks } from "@/components/blocks";
import { badges } from "@/data/badges";
import {
  b2bModel, benefits, challenges, classTech, commitments, enterpriseCertificate, enterpriseLevels, enterpriseProcess, enterpriseValues, enterpriseVision,
  financeModels, flexibleHours, formats, inHouseNote, levelsIntro, packages, priceNote, processIntro, profilePdf, trainingStrength,
} from "@/data/partners";
import { site } from "@/data/site";

export const metadata = {
  title: "Tiếng Trung cho nhân sự doanh nghiệp Bắc Ninh",
  description: "Tiếng Trung thực chiến cho nhân sự doanh nghiệp: học tại nhà máy, tại trung tâm hoặc trực tuyến, lịch theo ca kíp, báo cáo định kỳ cho bộ phận nhân sự.",
  alternates: { canonical: "/hop-tac/doanh-nghiep" },
};

// Thứ tự các mục theo phần A của hồ sơ năng lực (trang 5–11).
export default function Enterprise() {
  return (
    <>
      <PageHero title="Đào tạo tiếng Trung cho nhân sự doanh nghiệp" lead="Giải pháp tiếng Trung thực chiến cho doanh nghiệp FDI và doanh nghiệp có đội ngũ Việt – Trung tại Bắc Ninh." photos={["lop-tieng-trung", "lop-nguoi-lon", "hoi-dap-cap"]} badges={badges.doanhNghiep} crumbs={[{ href: "/hop-tac", label: "Hợp tác" }]}>
        <a className="btn btn-gold btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
        <a className="btn btn-line btn-lg" href={profilePdf} download><FileDown size={18} aria-hidden /> Hồ sơ năng lực</a>
      </PageHero>

      <Section title="Tầm nhìn và định hướng hợp tác" sub={enterpriseVision}>
        <Features items={enterpriseValues} />
      </Section>

      <Section title="Bài toán và lợi ích hợp tác">
        <div className="about-grid top">
          <div>
            <h3>Thách thức thường gặp</h3>
            <ol className="challenges">
              {challenges.map((c) => <li key={c}>{c}</li>)}
            </ol>
          </div>
          <div>
            <h3>Giải pháp và giá trị</h3>
            <Features cols={2} items={benefits} />
          </div>
        </div>
        <p className="callout"><strong>Đào tạo ngay trên đội ngũ sẵn có.</strong> {inHouseNote}</p>
      </Section>

      <Section title="Mô hình đào tạo B2B">
        <div className="cards cards-3">
          {b2bModel.map((m) => (
            <article key={m.title} className="card">
              <h3>{m.title}</h3>
              <Ticks items={m.points} />
            </article>
          ))}
        </div>
      </Section>

      <Section title="Năng lực đào tạo">
        <Features cols={3} items={trainingStrength} />
      </Section>

      <Section title="Lộ trình đào tạo 4 cấp độ" sub={levelsIntro}>
        <Steps items={enterpriseLevels} />
        <p className="callout"><strong>Chứng nhận sau khóa học:</strong> {enterpriseCertificate}</p>
      </Section>

      <Section title="Hình thức học và quản trị lớp">
        <ImageBoxes items={formats} />
        <p className="callout"><strong>Khung giờ linh hoạt:</strong> {flexibleHours}</p>
        <div className="about-grid">
          <Stack ids={["lop-nguoi-lon", "hoi-dap-cap"]} />
          <div>
            <h3>Công nghệ quản trị và báo cáo</h3>
            <Features cols={2} items={classTech} />
          </div>
        </div>
      </Section>

      <Section title="Lộ trình triển khai hợp tác" sub={processIntro}>
        <Steps items={enterpriseProcess} />
      </Section>

      <Section title="Gói đề xuất và cơ chế hợp tác" sub={priceNote}>
        <div className="cards cards-3">
          {packages.map((p) => (
            <article key={p.label} className="card">
              <p className="eyebrow">{p.label}</p>
              <h3>{p.title}</h3>
              <Ticks items={p.points} />
            </article>
          ))}
        </div>
        <PriceTable table={{ title: "Mô hình tài chính linh hoạt", columns: ["Mô hình", "Cách làm"], rows: financeModels }} />
        <h3 className="after-table">4 cam kết dịch vụ</h3>
        <Features items={commitments} />
      </Section>

      <Section title="Lớp học tại WorldMap">
        <PhotoSlider label="Lớp học" ids={["lop-tieng-trung", "giao-vien-ban-ngu", "tru-so"]} />
      </Section>
      <CtaBand title="Khảo sát nhu cầu cho công ty bạn" text="Bài kiểm tra phân loại học viên miễn phí." />
    </>
  );
}
