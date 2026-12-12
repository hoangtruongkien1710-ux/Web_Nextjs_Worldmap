import { CampusList, ContactAside, Faq, PageHero, Section } from "@/components/blocks";
import RegisterForm from "@/components/RegisterForm";
import { badges } from "@/data/badges";
import { faqs } from "@/data/content";
import { site } from "@/data/site";

export const metadata = {
  title: "Liên hệ, đăng ký tư vấn ngoại ngữ Bắc Ninh",
  description: `Hotline/Zalo ${site.phone}. Ba cơ sở WorldMap Edu tại Võ Cường, Nam Sơn, Đại Đồng (Bắc Ninh). Đăng ký để được tư vấn và xếp lớp.`,
  alternates: { canonical: "/lien-he" },
};

export default function Contact() {
  return (
    <>
      <PageHero title="Liên hệ" lead="Gọi, nhắn Zalo hoặc để lại số điện thoại. Trung tâm giúp bạn chọn đúng lớp." photos={["toa-nha", "tru-so", "loi-vao"]} badges={badges.lienHe} />
      <section id="dang-ky" className="section signup">
        <div className="wrap signup-grid">
          <ContactAside title="Đăng ký tư vấn" text="Để lại số điện thoại, trung tâm gọi lại và giúp bạn chọn đúng lớp." />
          <RegisterForm />
        </div>
      </section>
      <Section title="Ba cơ sở tại Bắc Ninh" sub="Chọn nơi gần nhà hoặc gần chỗ làm.">
        <CampusList />
      </Section>
      <Section title="Câu hỏi thường gặp">
        <Faq items={faqs} />
      </Section>
    </>
  );
}
