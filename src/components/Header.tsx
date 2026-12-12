"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/data/site";

export default function Header({ menu = nav, home = "/", signup = "/lien-he#dang-ky" }: { menu?: { href: string; label: string }[]; home?: string; signup?: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  // Điện thoại: đổi trang thì đóng menu; bấm Esc cũng đóng.
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href={home}>
          <Image src="/assets/logo.webp" alt="" width={52} height={52} priority />
          <span>
            <strong>WorldMap Edu</strong>
            <small>{site.slogan}</small>
          </span>
        </Link>
        <nav id="menu-chinh" className={`main-nav${open ? " is-open" : ""}`} aria-label="Menu chính">
          {menu.map((n) => {
            const here = n.href === "/" ? path === "/" : path.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={here ? "page" : undefined} onClick={() => setOpen(false)}>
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
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-chinh" aria-label={open ? "Đóng menu" : "Mở menu"} onClick={() => setOpen(!open)}>
            {open ? <X size={28} aria-hidden /> : <Menu size={28} aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
