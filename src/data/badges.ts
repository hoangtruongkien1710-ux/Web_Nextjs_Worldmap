// Slogan nổi quanh ảnh đầu mỗi trang: [icon, dòng đậm, dòng nhỏ]. Chỉ ghi điều có trong tài liệu.
import {
  Award, BadgeCheck, BookOpen, Building2, CalendarDays, ClipboardCheck, Clock, FileText, Gift,
  GraduationCap, Globe, Handshake, MapPin, Phone, Tag, Target, TrendingUp, Tv, Users, type LucideIcon,
} from "lucide-react";

export type Badge = [LucideIcon, string, string];

export const badges = {
  home: [[Globe, "Giáo viên bản ngữ", "Cùng giáo viên Việt Nam"], [MapPin, "3 cơ sở", "Tại Bắc Ninh"]],
  khoaHoc: [[BookOpen, "4 chương trình", "Tiếng Anh và tiếng Trung"], [Tag, "Học phí công khai", "Giá niêm yết từng khóa"]],
  "tieng-trung": [[GraduationCap, "HSK & HSKK", "Luyện thi chứng chỉ"], [Clock, "90 phút/buổi", "Đủ thời gian thực hành"]],
  "tieng-anh-tre-em": [[GraduationCap, "Chuẩn Cambridge", "Starters · Movers · Flyers"], [BookOpen, "Academy Stars", "Giáo trình cho bé"]],
  ielts: [[Target, "Band 0 → 6.5", "Bốn chặng rõ ràng"], [BookOpen, "Mindset", "Giáo trình chính"]],
  toeic: [[Target, "Mục tiêu 750", "Đi từng chặng"], [ClipboardCheck, "Test đầu vào", "Xếp đúng trình độ"]],
  hocVien: [[BadgeCheck, "Chứng nhận", "Sau mỗi khóa học"], [TrendingUp, "Tiến bộ từng chặng", "Lộ trình rõ ràng"]],
  hopTac: [[Handshake, "Hợp tác lâu dài", "Quyền lợi rõ ràng"], [Building2, "Doanh nghiệp – Nhà trường", "Chương trình riêng"]],
  doanhNghiep: [[Building2, "Học tại nhà máy", "Hoặc tại trung tâm"], [TrendingUp, "Báo cáo định kỳ", "Gửi phòng nhân sự"]],
  truongHoc: [[BookOpen, "Giáo trình bản quyền", "Phonics, Workbook"], [Handshake, "Giáo viên mở lớp", "Sau 1–2 tuần kể từ khi ký"]],
  lienHe: [[Phone, "0984.938.163", "Hotline và Zalo"], [MapPin, "3 cơ sở", "Chọn nơi gần bạn"]],
} satisfies Record<string, Badge[]>;
