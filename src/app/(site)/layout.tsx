import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { organization } from "@/data/organization";
import Crumbs from "@/components/Crumbs";
import { programs } from "@/data/courses";
import { nav, site } from "@/data/site";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font",
});

const title = "WorldMap Edu – Tiếng Anh, tiếng Trung tại Bắc Ninh";
const description =
  "Trung tâm ngoại ngữ WorldMap Edu: tiếng Anh trẻ em, IELTS, TOEIC, tiếng Trung và HSK. 3 cơ sở tại Bắc Ninh, xếp lớp theo bài test đầu vào. Hotline 0984.938.163.";
// Chỉ cho Google lập chỉ mục khi đặt SITE_INDEXING=on (đọc lúc build).
const indexing = process.env.SITE_INDEXING === "on";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | WorldMap Edu" },
  description,
  robots: { index: indexing, follow: indexing },
  openGraph: { siteName: site.name, locale: "vi_VN", type: "website", images: ["/assets/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0a2472", viewportFit: "cover" };

// Tên từng trang cho BreadcrumbList.
const crumbLabels: Record<string, string> = {
  ...Object.fromEntries(nav.map((n) => [n.href, n.label])),
  ...Object.fromEntries(programs.map((x) => [`/khoa-hoc/${x.id}`, x.name])),
  "/hop-tac/doanh-nghiep": "Doanh nghiệp",
  "/hop-tac/truong-hoc": "Trường học",
  "/chinh-sach-bao-mat": "Chính sách bảo mật",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={font.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#noi-dung">Bỏ qua menu</a>
        <Header />
        <main id="noi-dung">{children}</main>
        <Footer />
        <JsonLd data={organization} />
        <Crumbs base={site.url} labels={crumbLabels} />
      </body>
    </html>
  );
}
