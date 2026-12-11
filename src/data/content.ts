// Chỉ ghi điều có trong hồ sơ năng lực và bảng giá.
import { Award, ClipboardCheck, Eye, Globe, Target, Tv } from "lucide-react";

export const reasons = [
  { icon: Globe, title: "Giáo viên Việt Nam và bản ngữ", text: "Giáo viên nước ngoài có bằng đại học và chứng chỉ TESOL, CELTA hoặc TEFL." },
  { icon: ClipboardCheck, title: "Xếp lớp theo bài test", text: "Kiểm tra đầu vào để mỗi người học đúng trình độ của mình." },
  { icon: Tv, title: "Lớp vừa đủ, phòng đủ đồ", text: "Phòng học có TV tương tác, học liệu trực quan và phần mềm quản lý lớp." },
  { icon: Award, title: "Chứng nhận đầu ra", text: "Ghi rõ cấp độ và 4 kỹ năng. Hỗ trợ đăng ký, luyện thi Cambridge, IELTS, HSK." },
];

export const purpose = [
  { icon: Target, label: "Sứ mệnh", title: "Xóa bỏ rào cản giao tiếp", text: "Đưa việc học ngoại ngữ trở nên thực tế, ứng dụng cao cho học sinh và người đi làm." },
  { icon: Eye, label: "Tầm nhìn", title: "Hệ thống ngoại ngữ uy tín tại Bắc Ninh", text: "Trở thành hệ thống đào tạo ngoại ngữ uy tín hàng đầu tại Bắc Ninh và các thủ phủ công nghiệp miền Bắc." },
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
