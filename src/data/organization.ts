// Dữ liệu có cấu trúc "Tổ chức giáo dục" dùng cho Google, ở cả website và trang đích.
import { campuses, site } from "./site";

export const organization = {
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
