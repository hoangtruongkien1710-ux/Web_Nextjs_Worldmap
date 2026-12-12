import { CtaBand, Head, PageHero, Photo, PhotoSlider, PosterRow, Section, StudentGrid } from "@/components/blocks";
import { badges } from "@/data/badges";
import type { ImageId } from "@/data/images";

export const metadata = {
  title: "Học viên và kết quả IELTS tại Bắc Ninh",
  description: "Kết quả IELTS của học viên WorldMap Edu cùng hình ảnh các lớp học, lớp khai giảng thật tại các cơ sở ở Bắc Ninh. Xem điểm số, tên trường và các lớp đang học.",
  alternates: { canonical: "/hoc-vien" },
};

const classes: ImageId[] = ["lop-nghe-gop-y", "hoi-dap-cap", "lop-tieng-trung", "giao-vien-ban-ngu", "lop-thieu-nhi", "hai-ban-viet-bai", "co-giao-va-be"];
const grid: ImageId[] = ["lop-nguoi-lon", "lop-tieng-trung", "co-giao-dung-lop", "lop-giao-vien-nuoc-ngoai", "loi-vao", "hai-ban-viet-bai"];
const posters: ImageId[] = ["poster-khai-giang", "poster-tieng-trung", "poster-buoi-hoc-hsk"];

export default function Students() {
  return (
    <>
      <PageHero title="Học viên WorldMap" lead="Kết quả thật của học viên và những buổi học tại trung tâm." photos={["nhan-chung-nhan", "lop-nghe-gop-y", "lop-thieu-nhi", "hoi-dap-cap"]} badges={badges.hocVien} />
      <section className="section results">
        <div className="wrap">
          <Head title="Kết quả IELTS" sub="Học sinh các trường THPT tại Bắc Ninh." />
          <StudentGrid />
        </div>
      </section>
      <Section title="Trong lớp học">
        <PhotoSlider label="Trong lớp học" ids={classes} />
        <div className="gallery">
          {grid.map((id) => <Photo key={id} id={id} sizes="(max-width: 740px) 120vw, 480px" />)}
        </div>
      </Section>
      <Section title="Hoạt động và khai giảng">
        <PosterRow ids={posters} />
      </Section>
      <CtaBand title="Bạn muốn đạt kết quả như vậy?" text="Làm bài kiểm tra đầu vào để biết mình cần bắt đầu từ chặng nào." />
    </>
  );
}
