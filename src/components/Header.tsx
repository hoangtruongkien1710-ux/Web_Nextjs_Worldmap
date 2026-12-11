"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { nav, site } from "@/data/site";

export default function Header({ menu = nav, home = "/", signup = "/lien-he#dang-ky" }: { menu?: { href: string; label: string }[]; home?: string; signup?: string }) {
  const path = usePathname();
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    // Điện thoại: cuộn xuống thu menu, cuộn lên hiện lại.
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 8) {
        setCompact(y > last && y > 200);
        last = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${compact ? " is-compact" : ""}`}>
      <div className="wrap header-row">
        <Link className="brand" href={home}>
          <Image src="/assets/logo.webp" alt="" width={52} height={52} priority />
          <span>
            <strong>WorldMap Edu</strong>
            <small>{site.slogan}</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Menu chính">
          {menu.map((n) => {
            const here = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={here ? "page" : undefined}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-cta">
          <a className="header-phone" href={site.tel}>
            <Phone size={18} aria-hidden /> {site.phone}
          </a>
          <Link className="btn btn-gold" href={signup}>Đăng ký</Link>
        </div>
      </div>
    </header>
  );
}
