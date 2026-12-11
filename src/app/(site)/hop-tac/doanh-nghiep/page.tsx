import { FileDown, Phone } from "lucide-react";
import { CtaBand, Features, ImageBoxes, PageHero, PhotoSlider, PriceTable, Section, Stack, Steps, Ticks } from "@/components/blocks";
import { badges } from "@/data/badges";
import { benefits, enterpriseLevels, enterpriseProcess, formats, packages, profilePdf } from "@/data/partners";
import { site } from "@/data/site";

export const metadata = {
  title: "Đào tạo tiếng Trung cho doanh nghiệp tại Bắc Ninh",
  description: "Tiếng Trung thực chiến cho nhân sự doanh nghiệp: học tại nhà máy, tại trung tâm hoặc trực tuyến, lịch theo ca kíp, báo cáo định kỳ cho HR.",
  alternates: { canonical: "/hop-tac/doanh-nghiep" },
};

export default function Enterprise() {
  return (
    <>
      <PageHero title="Tiếng Trung cho doanh nghiệp" lead="Giải pháp tiếng Trung thực chiến cho doanh nghiệp FDI và doanh nghiệp có đội ngũ Việt – Trung tại Bắc Ninh." photos={["lop-tieng-trung", "lop-nguoi-lon", "hoi-dap-cap"]} badges={badges.doanhNghiep} crumbs={[{ href: "/hop-tac", label: "Hợp tác" }]}>
        <a className="btn btn-gold btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
        <a className="btn btn-line btn-lg" href={profilePdf} download><FileDown size={18} aria-hidden /> Hồ sơ năng lực</a>
      </PageHero>

      <Section title="Doanh nghiệp được gì" sub="Đào tạo ngay trên đội ngũ sẵn có: những người đã hiểu việc, hiểu quy trình.">
        <Features items={benefits} />
      </Section>

      <Section title="Lộ trình 4 cấp độ" sub="Mỗi nhân sự được xếp đúng điểm xuất phát sau bài kiểm tra đầu vào.">
        <Steps items={enterpriseLevels} />
      </Section>

      <Section title="Hình thức học">
        <ImageBoxes items={formats} />
        <p className="callout">Khung giờ linh hoạt: sáng, chiều, sau giờ hành chính (17:30–21:00) hoặc theo lịch đổi ca của nhà máy.</p>
        <div className="about-grid">
          <Stack ids={["lop-nguoi-lon", "hoi-dap-cap"]} />
          <div>
            <h3>Giảng viên và giáo trình</h3>
            <Ticks
              items={[
                "Giảng viên tốt nghiệp chuyên ngành tiếng Trung, HSK 5–6 / HSKK cao cấp",
                "Giảng viên bản ngữ phát âm chuẩn tiếng Phổ thông",
                "Giáo trình chuẩn quốc tế kèm từ vựng, tình huống công xưởng và văn phòng",
                "Khoảng 70% thời lượng thực hành nghe – nói",
              ]}
            />
          </div>
        </div>
      </Section>

      <Section title="Quy trình triển khai">
        <Steps items={enterpriseProcess} />
      </Section>

      <Section title="Gói hợp tác" sub="Đơn giá báo riêng theo chương trình, thời lượng (20–36 buổi, 90–120 phút/buổi) và đội ngũ giảng viên. Lớp càng lớn, chiết khấu càng cao.">
        <div className="cards cards-3">
          {packages.map((p) => (
            <article key={p.title} className="card">
              <h3>{p.title}</h3>
              <Ticks items={p.points} />
            </article>
          ))}
        </div>
        <PriceTable
          table={{
            title: "Hai cách chi trả",
            columns: ["Mô hình", "Cách làm"],
            rows: [
              ["Doanh nghiệp tài trợ 100%", "Lớp riêng theo sĩ số, chiết khấu theo quy mô học viên."],
              ["Đồng tài trợ", "Doanh nghiệp hỗ trợ một phần học phí; WorldMap ưu đãi học phí đoàn thể cho nhân viên."],
            ],
          }}
        />
      </Section>
      <Section title="Lớp học tại WorldMap">
        <PhotoSlider label="Lớp học" ids={["lop-tieng-trung", "giao-vien-ban-ngu", "tru-so"]} />
      </Section>
      <CtaBand title="Khảo sát nhu cầu cho công ty bạn" text="Bài kiểm tra phân loại học viên miễn phí." />
    </>
  );
}
