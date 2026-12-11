// Ghép các phần của website thành một trang.
import { ArrowRight } from "lucide-react";
import { CampusList, ClassMoments, Faq, Head, PhotoSlider, ProgramCards, Section, StudentGrid } from "@/components/blocks";
import { Hero, Intro, Partners, Why } from "@/components/home";
import SignupPopup from "@/components/SignupPopup";
import { faqs } from "@/data/content";
import { site } from "@/data/site";

export const metadata = {
  title: "Tuyển sinh tiếng Anh, tiếng Trung tại Bắc Ninh | WorldMap Edu",
  description: `Tiếng Anh trẻ em, IELTS, TOEIC, tiếng Trung và HSK. Kiểm tra đầu vào, xếp lớp đúng trình độ. Hotline ${site.phone}.`,
  alternates: { canonical: "/tuyen-sinh" },
};

function Cta({ title, text, button }: { title: string; text: string; button: string }) {
  return (
    <div className="wrap lp-cta-wrap">
      <div className="lp-cta">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <a className="btn btn-gold" href="#dang-ky">{button} <ArrowRight size={20} aria-hidden /></a>
      </div>
    </div>
  );
}

export default function Landing() {
  return (
    <div className="lp">
      <div className="lp-progress" aria-hidden />
      <Hero signup="#dang-ky" />
      <Intro />
      <Section id="khoa-hoc" title="Bạn muốn học gì?" sub="Mỗi chương trình có lộ trình và học phí riêng.">
        <ProgramCards />
      </Section>
      <Cta title="Chưa biết nên học lớp nào?" text="Làm bài kiểm tra đầu vào, trung tâm xếp lớp đúng trình độ của bạn." button="Đăng ký kiểm tra đầu vào" />
      <section id="hoc-vien" className="section results">
        <div className="wrap">
          <Head title="Học viên đã đạt được" sub="Kết quả IELTS của học sinh các trường THPT tại Bắc Ninh." />
          <StudentGrid />
        </div>
      </section>
      <Cta title="Bạn muốn đạt kết quả như vậy?" text="Để lại số điện thoại, trung tâm tư vấn lộ trình phù hợp." button="Đăng ký học ngay" />
      <Why />
      <ClassMoments />
      <Section title="Lớp học tại WorldMap" sub="Những khoảnh khắc thật trong các lớp tiếng Anh và tiếng Trung.">
        <PhotoSlider label="Hình ảnh lớp học" ids={["hai-ban-viet-bai", "lop-nguoi-lon", "lop-nghe-gop-y", "hoi-dap-cap", "nhan-chung-nhan", "viet-tu-vung"]} />
      </Section>
      <Partners />
      <Section title="Không gian trung tâm" sub="Giáo viên đứng lớp, phòng học có TV tương tác và học liệu trực quan.">
        <PhotoSlider label="Hình ảnh trung tâm" ids={["co-giao-dung-lop", "giao-vien-ban-ngu", "lop-tieng-trung", "co-giao-va-be", "lop-giao-vien-nuoc-ngoai", "lop-thieu-nhi", "lop-luyen-viet", "loi-vao", "toa-nha", "tru-so"]} />
      </Section>
      <Section title="Ba cơ sở tại Bắc Ninh" sub="Chọn nơi gần nhà hoặc gần chỗ làm.">
        <CampusList />
      </Section>
      <Section title="Câu hỏi thường gặp">
        <Faq items={faqs.slice(0, 4)} />
      </Section>
      <Cta title="Bắt đầu hành trình của bạn hôm nay" text="Chọn cơ sở gần bạn và lịch học phù hợp." button="Đăng ký tư vấn" />
      <SignupPopup />
    </div>
  );
}
