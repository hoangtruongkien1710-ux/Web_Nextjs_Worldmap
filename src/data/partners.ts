// Nội dung hợp tác, theo hồ sơ năng lực (phần A: doanh nghiệp, phần B: trường học).
import { Banknote, BookOpen, Building2, CalendarDays, Headset, Laptop, Megaphone, School, Shirt, TrendingUp, Users, BookCheck } from "lucide-react";

export const profilePdf = "/assets/ho-so-nang-luc-worldmap-edu.pdf";

export const benefits = [
  { icon: TrendingUp, title: "Phối hợp nhanh hơn", text: "Giao tiếp trực tiếp, rõ ràng, giảm hiểu lầm trong công việc hằng ngày." },
  { icon: Banknote, title: "Tối ưu chi phí nhân sự", text: "Nâng năng lực người trong công ty, giảm phụ thuộc phiên dịch." },
  { icon: BookCheck, title: "Chuẩn hóa từ vựng nghề", text: "Bám sát tài liệu, biểu mẫu và tình huống thật tại công ty." },
  { icon: Users, title: "Giữ chân nhân tài", text: "Chính sách đào tạo thiết thực giúp đội ngũ gắn bó." },
];

export const enterpriseLevels = [
  { title: "Nền tảng", tag: "HSK 1–2", text: "Cho người chưa biết hoặc mất gốc: phát âm, chào hỏi, số đếm, chỉ dẫn đơn giản tại nơi làm việc." },
  { title: "Giao tiếp công việc", tag: "HSK 3", text: "Báo cáo tiến độ, trao đổi qua WeChat, Zalo, email, tiếp nhận chỉ thị." },
  { title: "Chuyên ngành", tag: "HSK 3–4+", text: "Thiết kế riêng cho sản xuất, QC/QA, kho vận, xuất nhập khẩu, hành chính nhân sự, kỹ thuật." },
  { title: "Nâng cao và luyện thi", tag: "HSK / HSKK", text: "Họp chuyên môn, thuyết trình, đàm phán cơ bản, thi chứng chỉ HSK." },
];

export const formats = [
  { photo: "lop-nguoi-lon" as const, icon: Building2, title: "Tại doanh nghiệp", text: "Giảng viên đến phòng đào tạo của công ty, nhà máy. Tiết kiệm di chuyển, dễ quản lý sĩ số." },
  { photo: "lop-nghe-gop-y" as const, icon: School, title: "Tại trung tâm", text: "Học tại Võ Cường, Nam Sơn hoặc Đại Đồng, lớp nhóm 10–15 người." },
  { photo: "goc-hoc-tap" as const, icon: Laptop, title: "Kết hợp trực tuyến", text: "Cho nhân sự đi công tác, làm việc phân tán hoặc cần thêm buổi luyện nói." },
];

export const enterpriseProcess = [
  { title: "Khảo sát và kiểm tra đầu vào", tag: "3–5 ngày", text: "Làm việc với HR để nắm mục tiêu từng vị trí, kiểm tra trình độ học viên miễn phí." },
  { title: "Chốt lộ trình, ký hợp đồng", tag: "3–5 ngày", text: "Thống nhất giáo trình, lịch học, sĩ số và chi phí." },
  { title: "Giảng dạy và báo cáo", tag: "Suốt khóa", text: "Gửi báo cáo chuyên cần và tiến độ hằng tháng cho doanh nghiệp." },
  { title: "Đánh giá đầu ra", tag: "Cuối khóa", text: "Kiểm tra năng lực, cấp chứng nhận, tư vấn lộ trình tiếp theo." },
];

export const packages = [
  { title: "Khởi động: giao tiếp cơ bản", points: ["20–30 buổi", "Nhân viên mới, mất gốc", "Phát âm, nghe nói phản xạ công việc"] },
  { title: "Chuyên biệt: theo phòng ban", points: ["15–20 học viên mỗi lớp", "Từ vựng, tình huống riêng từng bộ phận", "Sản xuất, QC, kho vận, văn phòng"] },
  { title: "Chiến lược: trọn gói quý, năm", points: ["Nhiều cấp độ liên tục", "Chiết khấu cao theo quy mô", "Miễn phí khảo sát đầu vào"] },
];

export const schoolModels = [
  { photo: "giao-vien-ban-ngu" as const, icon: Users, title: "Giáo viên mở lớp tại WorldMap", text: "Trung tâm chuẩn bị pháp lý, phòng học, lễ tân, tuyển sinh. Giáo viên tập trung chuyên môn, chia sẻ doanh thu minh bạch." },
  { photo: "lop-thieu-nhi" as const, icon: School, title: "Tiếng Anh tăng cường tại trường", text: "Trọn gói chương trình, giáo trình bản quyền, giáo viên Việt Nam và nước ngoài dạy theo thời khóa biểu của nhà trường." },
  { photo: "co-giao-va-be" as const, icon: CalendarDays, title: "Workshop, trại hè, kiểm tra năng lực", text: "Giao lưu cùng giáo viên bản ngữ, đánh giá trình độ chuẩn Cambridge, IELTS miễn phí cho học sinh." },
];

export const schoolPrograms = [
  { title: "Mầm non và tiểu học", text: "8–10 học sinh mỗi lớp: ngữ âm chuẩn, kể chuyện, trò chơi ngôn ngữ." },
  { title: "Giao tiếp phản xạ, lấy gốc", text: "Phát âm, cấu trúc câu, thuyết trình nhóm." },
  { title: "Luyện thi Cambridge và IELTS", text: "Starters, Movers, Flyers và IELTS, 12–15 học sinh mỗi lớp." },
  { title: "Hoạt động bổ trợ", text: "Câu lạc bộ tiếng Anh và diễn xuất, Global Citizens, cuộc thi học bổng, ngày hội ngôn ngữ." },
];

export const schoolSupport = [
  { icon: Headset, title: "Vận hành", text: "Tiếp phụ huynh, thu học phí, xếp lịch, điểm danh, xử lý phản hồi." },
  { icon: Megaphone, title: "Tuyển sinh", text: "Ấn phẩm, Fanpage, quảng cáo, lớp học thử, sự kiện trải nghiệm." },
  { icon: BookOpen, title: "Học liệu", text: "Giáo trình bản quyền, ngân hàng đề, workshop chuyên môn định kỳ." },
  { icon: Shirt, title: "Hình ảnh", text: "Đồng phục, nhận diện, truyền thông hồ sơ giáo viên." },
];

export const schoolProcess = [
  { title: "Liên hệ và trao đổi", text: "Khảo sát định hướng, đối tượng học sinh, quy mô lớp." },
  { title: "Thẩm định hồ sơ", text: "Đối chiếu pháp lý, bằng cấp; thống nhất giáo trình, thời khóa biểu." },
  { title: "Ký hợp đồng", text: "Chốt quyền lợi, trách nhiệm, chuẩn chất lượng, báo cáo." },
  { title: "Khai giảng", text: "Truyền thông khai giảng, bàn giao công cụ, chăm sóc học viên." },
];
