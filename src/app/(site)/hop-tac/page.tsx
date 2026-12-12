import { Building2, FileDown, School } from "lucide-react";
import { CtaBand, Features, ImageBoxes, PageHero, PhotoSlider, Section, Ticks } from "@/components/blocks";
import { badges } from "@/data/badges";
import { idealEnterprise, idealSchools, partnerClosing, pillars, profilePdf } from "@/data/partners";

export const metadata = {
  title: "Hợp tác đào tạo ngoại ngữ cho đối tác",
  description: "WorldMap Edu hợp tác đào tạo tiếng Trung cho nhân sự doanh nghiệp và phát triển chương trình tiếng Anh cùng trường học, giáo viên tại Bắc Ninh.",
  alternates: { canonical: "/hop-tac" },
};

export default function Partners() {
  return (
    <>
      <PageHero title="Hợp tác cùng WorldMap" lead="Đào tạo ngoại ngữ cho doanh nghiệp, trường học và giáo viên, trên hợp đồng rõ quyền lợi và trách nhiệm." photos={["lop-giao-vien-nuoc-ngoai", "lop-thieu-nhi"]} badges={badges.hopTac}>
        <a className="btn btn-gold btn-lg" href={profilePdf} download><FileDown size={18} aria-hidden /> Tải hồ sơ năng lực</a>
      </PageHero>

      <Section title="Bạn là ai?">
        <ImageBoxes
          cols={2}
          items={[
            { photo: "lop-nguoi-lon", icon: Building2, title: "Doanh nghiệp", text: "Tiếng Trung thực chiến cho doanh nghiệp FDI và doanh nghiệp có đội ngũ Việt – Trung.", points: ["Học tại công ty, tại trung tâm hoặc trực tuyến", "Lịch theo ca kíp sản xuất", "Báo cáo định kỳ cho phòng nhân sự"], href: "/hop-tac/doanh-nghiep", cta: "Chương trình doanh nghiệp" },
            { photo: "lop-thieu-nhi", icon: School, title: "Trường học và giáo viên", text: "Liên kết chương trình tiếng Anh tại trường, hoặc cùng mở lớp tại WorldMap.", points: ["Giáo trình bản quyền, giáo viên Việt Nam và nước ngoài", "Trung tâm lo vận hành và tuyển sinh", "Đồng tổ chức workshop, trại hè"], href: "/hop-tac/truong-hoc", cta: "Mô hình hợp tác" },
          ]}
        />
      </Section>

      <Section title="Bốn trụ cột giá trị cho đối tác">
        <Features items={pillars} />
      </Section>
      <Section title="Đối tác lý tưởng của WorldMap Edu" sub={partnerClosing}>
        <h3 className="after-table">Doanh nghiệp</h3>
        <Features items={idealEnterprise} />
        <h3 className="after-table">Trường học và giáo viên</h3>
        <Ticks items={idealSchools} />
      </Section>
      <Section title="Tại trung tâm">
        <PhotoSlider label="Hình ảnh trung tâm" ids={["toa-nha", "loi-vao", "co-giao-va-be", "lop-nghe-gop-y"]} />
      </Section>
      <CtaBand title="Trao đổi về hợp tác" text="Gọi cho chúng tôi để hẹn khảo sát nhu cầu." />
    </>
  );
}
