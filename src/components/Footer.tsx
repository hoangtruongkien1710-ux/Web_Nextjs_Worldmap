import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, MessageCircle, Phone } from "lucide-react";
import { programs } from "@/data/courses";
import { campuses, nav, site } from "@/data/site";

export default function Footer({ menu = nav, home = "/", signup = "/lien-he#dang-ky" }: { menu?: { href: string; label: string }[]; home?: string; signup?: string }) {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <Link className="footer-logo" href={home}>
              <Image src="/assets/logo.webp" alt="Logo WorldMap Edu" width={96} height={96} />
            </Link>
            <p className="footer-brand">WorldMap Edu</p>
            <p>{site.fullName}</p>
            <p>{site.company}<br />Mã số thuế: {site.taxCode}</p>
            <ul>{campuses.map((c) => <li key={c.id}>{c.address}</li>)}</ul>
          </div>
          <div>
            <h2>Khóa học</h2>
            <ul className="footer-links">
              {programs.map((p) => <li key={p.id}><Link href={`/khoa-hoc/${p.id}`}>{p.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2>Trang</h2>
            <ul className="footer-links">
              {menu.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2>Liên hệ</h2>
            <ul className="footer-links">
              <li><a href={site.tel}>{site.phone}</a></li>
              <li><a href={site.zalo} target="_blank" rel="noopener noreferrer">Zalo</a></li>
              <li><a href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link></li>
            </ul>
          </div>
        </div>
      </footer>
      <nav className="quick" aria-label="Liên hệ nhanh">
        <button type="button" popoverTarget="lien-he-nhanh"><Phone size={20} aria-hidden /> Liên hệ</button>
        <Link href={signup} className="quick-main"><ClipboardCheck size={20} aria-hidden /> Đăng ký</Link>
      </nav>
      {/* popover của trình duyệt: bấm ra ngoài hoặc Esc là đóng, không cần JavaScript */}
      <div id="lien-he-nhanh" className="contact-pop" popover="auto">
        <a href={site.tel}><Phone size={20} aria-hidden /> {site.phone}</a>
        <a href={site.zalo} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} aria-hidden /> Nhắn Zalo</a>
        <a href={site.facebook} target="_blank" rel="noopener noreferrer"><span className="fb-icon" aria-hidden>f</span> Facebook</a>
      </div>
    </>
  );
}
