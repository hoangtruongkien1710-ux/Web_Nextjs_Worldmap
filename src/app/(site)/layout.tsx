import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { campuses, site } from "@/data/site";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font",
});

const title = "WorldMap Edu – Tiếng Anh, tiếng Trung tại Bắc Ninh";
const description =
  "Trung tâm ngoại ngữ WorldMap Edu: tiếng Anh trẻ em, IELTS, TOEIC, tiếng Trung và HSK. 3 cơ sở tại Bắc Ninh. Hotline 0984.938.163.";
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

const organization = {
  "@type": "EducationalOrganization",
  name: site.name,
  alternateName: site.fullName,
  legalName: site.company,
  taxID: site.taxCode,
  url: site.url,
  logo: new URL("/assets/logo.webp", site.url).href,
  telephone: site.tel.replace("tel:0", "+84"),
  sameAs: [site.facebook],
  location: campuses.map((c) => ({
    "@type": "Place",
    name: c.name,
    address: { "@type": "PostalAddress", streetAddress: c.address, addressRegion: "Bắc Ninh", addressCountry: "VN" },
  })),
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
      </body>
    </html>
  );
}
