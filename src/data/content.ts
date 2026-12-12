// Chỉ ghi điều có trong hồ sơ năng lực và bảng giá.
import { Award, BookOpen, ClipboardCheck, Drama, Eye, Gamepad2, Globe, GraduationCap, Mic, PartyPopper, Target, TrendingUp, Trophy, Tv, User, Users, type LucideIcon } from "lucide-react";
import type { Program } from "./courses";
import type { ImageId } from "./images";

export const reasons = [
  { icon: Globe, title: "Giáo viên Việt Nam và bản ngữ", text: "Giáo viên nước ngoài có bằng đại học và chứng chỉ TESOL, CELTA hoặc TEFL." },
  { icon: ClipboardCheck, title: "Xếp lớp theo bài test", text: "Kiểm tra đầu vào để mỗi người học đúng trình độ của mình." },
  { icon: Tv, title: "Phòng học có công nghệ", text: "Phòng học có TV tương tác, học liệu trực quan và phần mềm quản lý lớp." },
  { icon: Award, title: "Chứng nhận đầu ra", text: "Ghi rõ cấp độ và 4 kỹ năng. Hỗ trợ đăng ký, luyện thi Cambridge, IELTS, HSK." },
];

// Nguyên văn hồ sơ năng lực, trang 2. Không đặt tiêu đề riêng, không rút gọn.
export const purpose = [
  { icon: Eye, label: "Tầm nhìn", text: "Trở thành hệ thống đào tạo ngoại ngữ uy tín hàng đầu tại Bắc Ninh và các thủ phủ công nghiệp miền Bắc." },
  { icon: Target, label: "Sứ mệnh", text: "Xóa bỏ rào cản giao tiếp, đưa việc học ngoại ngữ trở nên thực tế, ứng dụng cao cho học sinh và người đi làm." },
];

// Ảnh vuông. size: cạnh ảnh gốc (px).
export const students = [
  { name: "Đinh Quốc Đạt", school: "THPT Lý Thường Kiệt", score: "8.0", img: "hv-dat", size: 590 },
  { name: "Lê Phương Linh", school: "THPT Chuyên Bắc Ninh", score: "7.5", img: "hv-linh", size: 1254 },
  { name: "Dương Thị Nguyên", school: "THPT Tiên Du 1", score: "7.0", img: "hv-nguyen", size: 1254 },
  { name: "Nguyễn Đức Nghĩa", school: "THPT Quế Võ 1", score: "7.0", img: "hv-nghia", size: 1254 },
];

export const faqs = [
  {
    q: "Con mấy tuổi thì học được?",
    for: ["tieng-anh-tre-em", "ielts"],
    a: "Chương trình tiếng Anh trẻ em dành cho bé 4–11 tuổi. Học sinh THCS có khóa Pre-IELTS Easy, THCS và THPT học được lộ trình IELTS.",
  },
  {
    q: "Chưa biết mình ở trình độ nào thì chọn lớp ra sao?",
    for: ["tieng-trung", "tieng-anh-tre-em", "ielts", "toeic"],
    a: "Bạn làm bài test đầu vào, trung tâm xếp lớp theo kết quả. Gọi hoặc nhắn Zalo để hẹn lịch.",
  },
  {
    q: "Học phí trên web đã là giá cuối chưa?",
    for: ["tieng-trung", "tieng-anh-tre-em", "ielts", "toeic"],
    a: "Đó là giá niêm yết. Ưu đãi áp dụng theo từng thời điểm, bạn gọi để hỏi ưu đãi hiện tại.",
  },
  {
    q: "Học tiếng Trung có được tặng sách không?",
    for: ["tieng-trung"],
    a: "Gói combo được tặng trọn bộ sách theo gói. Lớp giao tiếp cơ bản tặng giáo trình, lớp giao tiếp nâng cao tặng sách Dương Châu.",
  },
  {
    q: "Học xong có chứng nhận không?",
    for: ["tieng-trung", "tieng-anh-tre-em", "ielts", "toeic"],
    a: "Có. WorldMap Edu cấp chứng nhận hoàn thành khóa học ghi rõ cấp độ và đánh giá 4 kỹ năng, đồng thời hỗ trợ đăng ký, luyện thi Cambridge, IELTS, HSK.",
  },
  {
    q: "Công ty muốn mở lớp tiếng Trung ngay tại nhà máy được không?",
    for: ["tieng-trung"],
    a: "Được. Giảng viên đến dạy tại doanh nghiệp, hoặc học tại trung tâm, hoặc kết hợp trực tuyến. Lịch học xếp theo ca kíp của nhà máy.",
  },
];

// Theo poster "Một buổi học HSK tại WorldMap".
export const hskLesson = [
  { title: "Khởi động và ôn nhanh", text: "Nhắc lại bài buổi trước." },
  { title: "Học nội dung mới", text: "Từ vựng và ngữ pháp của bài." },
  { title: "Nghe, nhận diện, phản xạ", text: "Luyện tai và phản ứng nhanh." },
  { title: "Thực hành câu và tình huống", text: "Dùng ngay điều vừa học." },
  { title: "Bài tập củng cố", text: "Làm bài tại lớp." },
  { title: "Chữa lỗi và giao nhiệm vụ ôn tập", text: "Sửa chỗ sai, giao việc về nhà." },
];

// "Học tại WorldMap được gì": theo hồ sơ năng lực (trang 3, 4, 8, 12, 13, 14) và bảng giá. Mục nào không có căn cứ cho khóa đó thì không đưa vào.
type Benefit = { icon: LucideIcon; title: string; text: string };

const englishTeachers = "Giáo viên Việt Nam có chứng chỉ quốc tế và kinh nghiệm dạy trẻ em, luyện thi; giáo viên nước ngoài có bằng đại học, TESOL/CELTA/TEFL và giấy phép lao động hợp lệ.";

const exam: Record<Program["id"], string | undefined> = {
  "tieng-trung": "Hỗ trợ đăng ký và ôn luyện thi HSK/HSKK quốc tế.",
  "tieng-anh-tre-em": "Hỗ trợ đăng ký, luyện thi Cambridge YLE.",
  ielts: "Hỗ trợ đăng ký, luyện thi IELTS.",
  toeic: undefined,
};

export function courseBenefits(id: Program["id"]): Benefit[] {
  const chinese = id === "tieng-trung";
  const list: (Benefit | false)[] = [
    { icon: ClipboardCheck, title: "Xếp lớp theo bài test đầu vào", text: "Kiểm tra đầu vào để mỗi người học đúng trình độ của mình." },
    { icon: Award, title: "Chứng nhận hoàn thành khóa", text: "Ghi rõ cấp độ và kết quả 4 kỹ năng." },
    !!exam[id] && { icon: GraduationCap, title: "Hỗ trợ đăng ký, luyện thi", text: exam[id]! },
    { icon: Tv, title: "Phòng học có công nghệ", text: "TV tương tác, học liệu trực quan và phần mềm quản lý lớp học." },
    {
      icon: Users,
      title: "Đội ngũ giáo viên",
      text: chinese ? "Giảng viên tốt nghiệp chuyên ngành Ngôn ngữ Trung Quốc, chứng chỉ HSK 5–6 / HSKK cao cấp; có giảng viên bản ngữ phát âm chuẩn tiếng Phổ thông." : englishTeachers,
    },
    chinese
      ? { icon: User, title: "Học theo yêu cầu", text: "Lớp kèm 1–1, nội dung và lộ trình xây dựng theo nhu cầu học viên." }
      : (id === "tieng-anh-tre-em" || id === "ielts") && { icon: TrendingUp, title: "Báo cáo tiến bộ cho phụ huynh", text: "Lễ tân, tư vấn viên lo khâu tiếp đón, điểm danh và báo cáo tiến bộ cho phụ huynh." },
  ];
  return list.filter((x): x is Benefit => !!x);
}

// Tiếng Anh trẻ em: nội dung học và hoạt động ngoại khóa (hồ sơ năng lực, trang 12).
export const kidsLearn: { photo: ImageId; icon: LucideIcon; title: string; text: string }[] = [
  { photo: "lop-thieu-nhi", icon: Mic, title: "Ngữ âm chuẩn", text: "Học phát âm chuẩn theo phương pháp Phonics." },
  { photo: "co-giao-va-be", icon: BookOpen, title: "Kể chuyện (story-telling)", text: "Học tiếng Anh qua những câu chuyện." },
  { photo: "co-giao-dung-lop", icon: Gamepad2, title: "Trò chơi ngôn ngữ", text: "Học tiếng Anh thông qua các trò chơi ngôn ngữ." },
];

export const kidsActivities: { icon: LucideIcon; title: string }[] = [
  { icon: Drama, title: "CLB Tiếng Anh và Diễn xuất" },
  { icon: Globe, title: "Global Citizens" },
  { icon: Trophy, title: "Cuộc thi học bổng" },
  { icon: PartyPopper, title: "Ngày hội ngôn ngữ" },
];
