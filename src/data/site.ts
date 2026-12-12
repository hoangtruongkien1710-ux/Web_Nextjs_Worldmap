// Thông tin liên hệ: chỉ sửa ở đây. Nguồn: hồ sơ năng lực.
export const site = {
  name: "WorldMap Edu",
  fullName: "Trung tâm Ngoại ngữ & Kỹ năng WorldMap",
  company: "Công ty TNHH World Map Việt Nam",
  taxCode: "2301281164",
  slogan: "Open up the world",
  phone: "0984.938.163",
  tel: "tel:0984938163",
  zalo: "https://zalo.me/0984938163",
  facebook: "https://www.facebook.com/WorldMapVietNam",
  url: process.env.SITE_URL || "https://worldmap.edu.vn",
};

export const campuses = [
  { id: "vo-cuong", name: "Cơ sở 1 – Võ Cường", address: "Số 259 Bình Than, P. Võ Cường, Bắc Ninh", near: "Thuận tiện KCN Quế Võ, KCN Khắc Niệm" },
  { id: "nam-son", name: "Cơ sở 2 – Nam Sơn", address: "TDP Lâm Dương, P. Nam Sơn, Bắc Ninh", near: "Thuận tiện KCN Nam Sơn – Hạp Lĩnh" },
  { id: "dai-dong", name: "Cơ sở 3 – Đại Đồng", address: "Thôn Đại Thượng, Xã Đại Đồng, Bắc Ninh", near: "Thuận tiện KCN VSIP, Đại Đồng – Hoàn Sơn, Tiên Sơn" },
];


export const nav = [
  { href: "/", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/khoa-hoc", label: "Khóa học" },
  { href: "/hoc-vien", label: "Học viên" },
  { href: "/su-kien", label: "Sự kiện" },
  { href: "/hop-tac", label: "Hợp tác" },
  { href: "/lien-he", label: "Liên hệ" },
];
