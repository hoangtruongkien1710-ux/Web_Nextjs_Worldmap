import Link from "next/link";
import { Phone } from "lucide-react";
import { Section } from "@/components/blocks";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <Section>
      <div className="prose">
        <h1>Không tìm thấy trang này</h1>
        <p>Đường dẫn có thể đã đổi hoặc bị gõ nhầm.</p>
        <div className="actions">
          <Link className="btn btn-gold btn-lg" href="/">Về trang chủ</Link>
          <a className="btn btn-line btn-lg" href={site.tel}><Phone size={18} aria-hidden /> Gọi {site.phone}</a>
        </div>
      </div>
    </Section>
  );
}
