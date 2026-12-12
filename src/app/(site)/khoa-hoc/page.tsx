import Link from "next/link";
import { ClassMoments, CtaBand, PageHero, PhotoSlider, PriceTable, ProgramCards, Section, Steps } from "@/components/blocks";
import { badges } from "@/data/badges";
import { programs } from "@/data/courses";

export const metadata = {
  title: "Khóa học tiếng Anh và tiếng Trung",
  description: "Tiếng Trung và HSK, tiếng Anh trẻ em, IELTS, TOEIC tại Bắc Ninh. Xem lộ trình, học phí từng chương trình và đăng ký kiểm tra đầu vào, xếp lớp đúng trình độ.",
  alternates: { canonical: "/khoa-hoc" },
};

export default function Courses() {
  return (
    <>
      <PageHero title="Khóa học" lead="Bốn chương trình tiếng Anh và tiếng Trung, mỗi chương trình có lộ trình từng chặng và học phí công khai." photos={["lop-giao-vien-nuoc-ngoai", "co-giao-va-be", "lop-nghe-gop-y", "lop-tieng-trung"]} badges={badges.khoaHoc} />
      <Section title="Chọn chương trình">
        <ProgramCards />
      </Section>
      <Section title="So sánh nhanh">
        <div className="panel">
          <PriceTable
            table={{
              title: "Các chương trình đang tuyển sinh",
              columns: ["Chương trình", "Dành cho", "Số chặng", "Học phí từ"],
              rows: programs.map((p) => [p.name, p.audience, `${p.ladder.length} chặng`, p.from]),
            }}
          />
        </div>
      </Section>
      <Section title="Bắt đầu học thế nào">
        <Steps
          items={[
            { title: "Liên hệ trung tâm", text: "Gọi, nhắn Zalo hoặc để lại số điện thoại." },
            { title: "Làm bài test đầu vào", text: "Để biết bạn đang ở trình độ nào." },
            { title: "Xếp lớp", text: "Chọn chặng phù hợp, cơ sở gần bạn và lịch học." },
            { title: "Vào học", text: "Cuối khóa nhận chứng nhận ghi rõ cấp độ và 4 kỹ năng." },
          ]}
        />
        <p className="more">
          <Link href="/lien-he#dang-ky">Đăng ký kiểm tra trình độ</Link>
        </p>
      </Section>
      <ClassMoments />
      <Section title="Lớp học tại WorldMap">
        <PhotoSlider label="Hình ảnh lớp học" ids={["lop-thieu-nhi", "lop-nghe-gop-y", "nhan-chung-nhan", "hoi-dap-cap", "co-giao-dung-lop"]} />
      </Section>
      <CtaBand />
    </>
  );
}
