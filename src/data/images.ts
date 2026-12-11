// Mọi ảnh trong public/assets, gọi theo id. Tạo bằng scripts/media.py.
export const images = {
  "lanh-dao-tuyen": { w: 1000, h: 1250, alt: "Ông Dương Văn Tuyến, Chủ tịch Hội đồng Thành viên" },
  "lanh-dao-thuy": { w: 1000, h: 1250, alt: "Bà Vũ Thanh Thuỷ, Giám đốc Điều hành" },
  "tru-so": { w: 1920, h: 1080, alt: "Trụ sở WorldMap Edu trên đường Bình Than nhìn từ trên cao" },
  "loi-vao": { w: 1750, h: 1080, alt: "Cô giáo đón học viên nhỏ tại cửa trung tâm WorldMap Edu" },
  "giao-vien-ban-ngu": { w: 1750, h: 1080, alt: "Giáo viên bản ngữ đang giảng bài tại lớp học WorldMap" },
  "phong-hoc": { w: 1750, h: 1080, alt: "Phòng học cho trẻ em với TV tương tác và sàn gỗ" },
  "nhan-chung-nhan": { w: 1750, h: 1080, alt: "Học viên nhận chứng nhận tại quầy lễ tân WorldMap Edu" },
  "lop-nguoi-lon": { w: 1750, h: 1080, alt: "Học viên làm bài trong lớp học tại WorldMap" },
  "lop-giao-vien-nuoc-ngoai": { w: 1038, h: 693, alt: "Thầy giáo nước ngoài trao đổi cùng cả lớp" },
  "lop-tieng-trung": { w: 1266, h: 843, alt: "Lớp học tiếng Trung buổi tối tại WorldMap" },
  "toa-nha": { w: 1748, h: 907, alt: "Tòa nhà trung tâm WorldMap Edu tại Bắc Ninh" },
  "hai-ban-viet-bai": { w: 1748, h: 1080, alt: "Hai bạn học sinh chăm chú làm bài trong lớp" },
  "goc-hoc-tap": { w: 1748, h: 928, alt: "Góc học tập của bé với ghế gỗ và TV tương tác" },
  "co-giao-va-be": { w: 1748, h: 874, alt: "Cô giáo giới thiệu bằng chứng nhận cho các bé" },
  "lop-thieu-nhi": { w: 1748, h: 874, alt: "Lớp tiếng Anh thiếu nhi học cùng TV tương tác" },
  "viet-tu-vung": { w: 1254, h: 706, alt: "Học viên chăm chú ghi chép trong buổi học" },
  "hoi-dap-cap": { w: 1254, h: 652, alt: "Hai học viên luyện hỏi đáp theo cặp" },
  "lop-nghe-gop-y": { w: 1254, h: 652, alt: "Cả lớp chú ý lắng nghe giáo viên góp ý" },
  "lop-luyen-viet": { w: 1254, h: 490, alt: "Giáo viên đến từng bàn hướng dẫn học viên làm bài" },
  "poster-khai-giang": { w: 1638, h: 1873, alt: "Không khí khai giảng các lớp học tại WorldMap" },
  "poster-tieng-trung": { w: 1374, h: 1145, alt: "Lớp tiếng Trung tại WorldMap: học tiếng Trung ngay hôm nay" },
  "poster-buoi-hoc-hsk": { w: 1122, h: 1402, alt: "Sáu bước của một buổi học HSK tại WorldMap" },
};

export type ImageId = keyof typeof images;

// Ảnh có sẵn trong mã (id) hoặc ảnh tải lên trong /admin.
export type Img = ImageId | { src: string; w: number; h: number; alt: string };
export const img = (p: Img) => (typeof p === "string" ? { src: `/assets/${p}.webp`, ...images[p] } : p);
