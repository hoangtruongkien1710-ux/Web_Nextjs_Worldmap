import { FileDown, Phone } from "lucide-react";
import { CtaBand, Features, ImageBoxes, PageHero, PhotoSlider, PriceTable, Section, Stack, Steps } from "@/components/blocks";
import { badges } from "@/data/badges";
import { profilePdf, schoolModels, schoolProcess, schoolPrograms, schoolSupport } from "@/data/partners";
import { site } from "@/data/site";

export const metadata = {
  title: "Hợp tác tiếng Anh với trường học và giáo viên",
  description: "Liên kết tiếng Anh tăng cường tại trường mầm non, tiểu học, THCS; giáo viên mở lớp tại WorldMap; workshop, trại hè.",
  alternates: { canonical: "/hop-tac/truong-hoc" },
};

export default function Schools() {
  return (
    <>
      <PageHero title="Trường học và giáo viên" lead="Cùng đào tạo và phát triển chương trình tiếng Anh, đồng hành kiến tạo thế hệ tự tin, hội nhập." photos={["loi-vao", "co-giao-va-be", "lop-thieu-nhi"]} badges={badges.truongHoc} crumbs={[{ href: "/hop-tac", label: "Hợp tác" }]}>
        <a className="btn btn-gold btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
        <a className="btn btn-line btn-lg" href={profilePdf} download><FileDown size={18} aria-hidden /> Hồ sơ năng lực</a>
      </PageHero>

      <Section title="Ba mô hình hợp tác">
        <ImageBoxes items={schoolModels} />
      </Section>

      <Section title="Chương trình tiếng Anh">
        <div className="about-grid">
          <Stack ids={["lop-thieu-nhi", "co-giao-va-be"]} />
          <div className="room-list">
            {schoolPrograms.map((p) => (
              <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="WorldMap hỗ trợ vận hành từ A đến Z" sub="Giáo viên Việt Nam có chứng chỉ quốc tế và kinh nghiệm dạy trẻ; giáo viên nước ngoài có bằng đại học, TESOL/CELTA/TEFL và giấy phép lao động.">
        <Features items={schoolSupport} />
      </Section>

      <Section title="Tự mở lớp hay hợp tác?">
        <div className="panel">
          <PriceTable
            table={{
              title: "So sánh cho giáo viên",
              columns: ["Tiêu chí", "Tự mở lớp", "Hợp tác cùng WorldMap"],
              rows: [
                ["Pháp lý", "Tự lo đăng ký kinh doanh, thuế", "Có sẵn pháp nhân, giấy phép, hợp đồng"],
                ["Mặt bằng", "Tự thuê, tự đầu tư thiết bị", "Phòng học chuẩn, đến là dạy"],
                ["Tuyển sinh", "Tự chạy quảng cáo, tư vấn", "Trung tâm hỗ trợ truyền thông, tư vấn"],
                ["Vận hành", "Vừa dạy vừa điểm danh, thu phí", "Tập trung chuyên môn"],
                ["Thời gian khởi động", "Thường 3–6 tháng", "1–2 tuần sau khi ký"],
              ],
            }}
          />
        </div>
      </Section>

      <Section title="Bốn bước triển khai">
        <Steps items={schoolProcess} />
      </Section>
      <Section title="Học cùng WorldMap">
        <PhotoSlider label="Lớp học" ids={["lop-thieu-nhi", "co-giao-dung-lop", "giao-vien-ban-ngu", "nhan-chung-nhan"]} />
      </Section>
      <CtaBand title="Mời thầy cô và nhà trường trao đổi" text="Gọi để hẹn lịch gặp và xem phòng học." />
    </>
  );
}
