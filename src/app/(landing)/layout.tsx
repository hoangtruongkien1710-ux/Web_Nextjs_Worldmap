// Trang đích tuyển sinh: giao diện như website, nhưng menu và chân trang trỏ tới các phần trong trang.
import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { organization } from "@/data/organization";
import { site } from "@/data/site";
import "../(site)/globals.css";
import "./landing.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font",
});

const indexing = process.env.SITE_INDEXING === "on";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots: { index: indexing, follow: indexing },
  openGraph: { siteName: site.name, locale: "vi_VN", type: "website", images: ["/assets/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0a2472", viewportFit: "cover" };

const menu = [
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#khoa-hoc", label: "Khóa học" },
  { href: "#hoc-vien", label: "Học viên" },
  { href: "#hop-tac", label: "Hợp tác" },
  { href: "#dang-ky", label: "Liên hệ" },
];

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={font.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#noi-dung">Bỏ qua menu</a>
        <Header menu={menu} home="#noi-dung" signup="#dang-ky" />
        <main id="noi-dung">{children}</main>
        <Footer menu={menu} home="#noi-dung" />
        <JsonLd data={organization} />
      </body>
    </html>
  );
}
