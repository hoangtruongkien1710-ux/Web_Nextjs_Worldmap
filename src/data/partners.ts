// Nội dung hợp tác, nguyên văn hồ sơ năng lực: phần A (doanh nghiệp, trang 5–11), phần B (trường học, trang 12–14), đối tác lý tưởng (trang 15).
// Không tự đặt lại tiêu đề, không rút gọn câu của hồ sơ.
import {
  Award, Banknote, BookCheck, BookOpen, Building2, CalendarClock, CalendarDays, ClipboardCheck, FileText, Globe, GraduationCap,
  Handshake, Headset, Laptop, Megaphone, School, Scale, Shirt, ShieldCheck, Smartphone, Target, TrendingUp, Tv, UserCheck, Users, BarChart3,
} from "lucide-react";

export const profilePdf = "/assets/ho-so-nang-luc-worldmap-edu.pdf";

// ---------- Phần A · Doanh nghiệp ----------

// Trang 5
export const enterpriseVision =
  "Trở thành đối tác đào tạo tiếng Trung uy tín hàng đầu cho doanh nghiệp tại Bắc Ninh và khu vực – nơi đội ngũ nhân sự tự tin giao tiếp, doanh nghiệp tối ưu hiệu quả vận hành và WorldMap Edu cùng đối tác phát triển thịnh vượng bền vững.";

export const enterpriseValues = [
  { icon: Target, title: "Thực chiến công việc", text: "Học để ứng dụng ngay trong sản xuất, văn phòng, kỹ thuật và quản lý." },
  { icon: CalendarClock, title: "Linh hoạt vận hành", text: "Lịch học phù hợp ca kíp và tiến độ sản xuất của doanh nghiệp." },
  { icon: ClipboardCheck, title: "Quản trị minh bạch", text: "Theo dõi chuyên cần, đánh giá năng lực và báo cáo định kỳ cho HR." },
  { icon: Handshake, title: "Đồng hành dài hạn", text: "Lộ trình nâng cao năng lực nhân sự theo từng giai đoạn phát triển." },
];

// Trang 6
export const challenges = [
  "Nhân viên Việt Nam hiểu ý quản lý/chuyên gia Trung Quốc chậm, dễ sai sót khi truyền đạt quy trình.",
  "Phụ thuộc nhiều vào phiên dịch, giảm tốc độ phối hợp giữa các bộ phận.",
  "Thiếu từ vựng chuyên ngành: sản xuất, chất lượng, kho vận, kỹ thuật, hành chính – nhân sự.",
  "Nhân sự cốt lõi thiếu lộ trình phát triển ngôn ngữ để thăng tiến và gắn bó lâu dài.",
];

export const benefits = [
  { icon: TrendingUp, title: "Tăng tốc độ phối hợp", text: "Giao tiếp trực tiếp, rõ ràng, giảm hiểu lầm trong công việc hằng ngày." },
  { icon: Banknote, title: "Tối ưu chi phí nhân sự", text: "Nâng năng lực nhân sự nội bộ, giảm áp lực quá tải phiên dịch." },
  { icon: BookCheck, title: "Chuẩn hóa từ vựng nghề nghiệp", text: "Bám sát tài liệu, biểu mẫu và tình huống thực tế tại công ty." },
  { icon: Users, title: "Phúc lợi và giữ chân nhân tài", text: "Chính sách đào tạo thiết thực giúp tăng gắn kết của đội ngũ." },
];

export const inHouseNote = "Thay vì tuyển mới nhân sự biết tiếng Trung với chi phí cao, doanh nghiệp nâng năng lực cho chính đội ngũ cốt cán đã hiểu việc, hiểu quy trình.";

// Trang 7
export const b2bModel = [
  { title: "Doanh nghiệp", points: ["Xác định mục tiêu đào tạo theo phòng ban, vị trí.", "Sắp xếp danh sách học viên, khung giờ học.", "Nghiệm thu qua báo cáo chuyên cần và đánh giá đầu ra."] },
  { title: "WorldMap Edu", points: ["Khảo sát đầu vào, thiết kế giáo trình riêng.", "Bố trí giảng viên chuyên môn cao, giàu thực tế.", "Quản lý lớp, gửi báo cáo định kỳ cho HR."] },
  { title: "Kết quả đầu ra", points: ["Đội ngũ giao tiếp tự tin, xử lý công việc chính xác và nâng cao năng suất chung."] },
];

export const trainingStrength = [
  { icon: GraduationCap, title: "Giảng viên tiếng Trung chất lượng cao", text: "Tốt nghiệp chuyên ngành Ngôn ngữ Trung Quốc, chứng chỉ HSK 5–6 / HSKK Cao cấp, kinh nghiệm giảng dạy cho nhân sự doanh nghiệp, khu công nghiệp; am hiểu văn hóa làm việc tại doanh nghiệp Trung Quốc." },
  { icon: Globe, title: "Giảng viên bản ngữ", text: "Phát âm chuẩn tiếng Phổ thông (普通话), chứng chỉ giảng dạy tiếng Trung quốc tế, am hiểu tác phong công nghiệp." },
  { icon: BookOpen, title: "Giáo trình tinh gọn – thực dụng", text: "Giáo trình chuẩn quốc tế kết hợp bộ từ vựng, hội thoại tình huống công xưởng và văn phòng do WorldMap Edu biên soạn. Khoảng 70% thời lượng thực hành phản xạ nghe – nói." },
];

// Trang 8
export const levelsIntro = "4 cấp độ nối tiếp, mỗi nhân sự được xếp đúng điểm xuất phát sau bài kiểm tra đầu vào và đi lên theo mục tiêu vị trí công việc.";

export const enterpriseLevels = [
  { title: "Tiếng Trung nền tảng và giao tiếp cơ bản", tag: "HSK 1–2", text: "Cho nhân viên chưa biết hoặc mất gốc. Chuẩn hóa phát âm (Pinyin), chào hỏi, số đếm, thời gian, chỉ dẫn đơn giản tại nơi làm việc." },
  { title: "Tiếng Trung giao tiếp công việc", tag: "HSK 3", text: "Cho văn phòng, trợ lý, tổ trưởng, kỹ thuật, kho vận. Báo cáo tiến độ, trao đổi qua WeChat/Zalo/Email, tiếp nhận chỉ thị, xử lý tình huống thường gặp." },
  { title: "Tiếng Trung chuyên ngành theo phòng ban", tag: "HSK 3–4+", text: "Thiết kế riêng: Sản xuất và QC/QA · Kho vận và XNK · Hành chính – Nhân sự – Kế toán · Kỹ thuật và Bảo trì." },
  { title: "Giao tiếp nâng cao và luyện thi chứng chỉ", tag: "HSK / HSKK", text: "Họp chuyên môn, thuyết trình, đàm phán cơ bản; đạt chứng chỉ HSK theo tiêu chuẩn xét thưởng, thăng tiến của công ty." },
];

export const enterpriseCertificate =
  "WorldMap Edu cấp chứng nhận hoàn thành ghi rõ cấp độ, số giờ đào tạo và kết quả 4 kỹ năng – cơ sở để doanh nghiệp xét thưởng, nâng bậc; đồng thời hỗ trợ đăng ký và ôn luyện thi HSK/HSKK quốc tế.";

// Trang 9
export const formats = [
  { photo: "lop-nguoi-lon" as const, icon: Building2, title: "Tại doanh nghiệp (Onsite)", text: "Giảng viên đến phòng đào tạo của công ty/nhà máy. Tiết kiệm di chuyển, dễ quản lý sĩ số." },
  { photo: "lop-nghe-gop-y" as const, icon: School, title: "Tại trung tâm", text: "Học tại Võ Cường / Nam Sơn / Đại Đồng, phòng nhóm 10–15 học viên. Hợp với nhân sự lẻ, lớp cán bộ nguồn." },
  { photo: "hoi-dap-cap" as const, icon: Laptop, title: "Kết hợp trực tuyến (Hybrid)", text: "Cho nhân sự đi công tác, làm việc phân tán hoặc cần thêm buổi luyện nói." },
];

export const flexibleHours = "Sáng · Chiều · Sau giờ hành chính (17:30–21:00) · Theo lịch đổi ca của nhà máy";

export const classTech = [
  { icon: ClipboardCheck, title: "Kiểm tra và phân lớp", text: "Đánh giá nghe – nói – đọc – viết của từng nhân viên để xếp lớp đồng đều." },
  { icon: UserCheck, title: "Điểm danh và chuyên cần", text: "Cập nhật sĩ số từng buổi, báo ngay cho HR khi học viên vắng mặt." },
  { icon: Smartphone, title: "Luyện tập ngoài giờ", text: "Bộ từ vựng chuyên ngành, mẫu câu công việc và bài tập ngắn ôn luyện trên điện thoại." },
  { icon: BarChart3, title: "Báo cáo định kỳ", text: "Tổng hợp chuyên cần, kết quả giữa kỳ – cuối kỳ và đề xuất điều chỉnh cho HR/Ban lãnh đạo." },
];

// Trang 10
export const processIntro = "Quy trình 4 bước chuẩn hóa – doanh nghiệp nắm rõ mốc thời gian, trách nhiệm và kết quả ở từng giai đoạn.";

export const enterpriseProcess = [
  { title: "Khảo sát nhu cầu và kiểm tra đầu vào", tag: "3–5 ngày", text: "Làm việc với HR/Quản lý để nắm mục tiêu từng vị trí, kiểm tra trình độ học viên (bài test phân loại miễn phí) và thống nhất khung chương trình." },
  { title: "Đề xuất lộ trình và ký kết hợp đồng", tag: "3–5 ngày", text: "Chốt giáo trình, lịch học, sĩ số lớp, cơ chế chi phí và ký hợp đồng đào tạo minh bạch." },
  { title: "Khai giảng, giảng dạy, báo cáo định kỳ", tag: "Xuyên suốt khóa", text: "Khai giảng, giảng dạy bám sát thực tế công việc, gửi báo cáo chuyên cần và tiến độ hằng tháng cho doanh nghiệp." },
  { title: "Đánh giá đầu ra và tổng kết khóa học", tag: "Cuối khóa", text: "Kiểm tra năng lực giao tiếp cuối khóa, cấp chứng nhận hoàn thành và tư vấn lộ trình nâng cao tiếp theo." },
];

// Trang 11
export const packages = [
  { label: "Gói khởi động", title: "Giao tiếp cơ bản", points: ["20–30 buổi", "Nhân viên mới, mất gốc", "Phát âm, nghe – nói phản xạ công việc hằng ngày"] },
  { label: "Gói chuyên biệt", title: "Theo phòng ban", points: ["15–20 học viên/lớp", "Từ vựng và tình huống riêng cho SX, QC, Kho vận, Văn phòng"] },
  { label: "Đối tác chiến lược", title: "Trọn gói quý/năm", points: ["Nhiều cấp độ liên tục", "Chiết khấu cao theo quy mô nhân sự", "Miễn phí khảo sát đầu vào"] },
];

export const financeModels = [
  ["Doanh nghiệp tài trợ 100%", "Lớp riêng theo sĩ số doanh nghiệp, hưởng chiết khấu B2B theo quy mô học viên."],
  ["Đồng tài trợ", "Doanh nghiệp hỗ trợ một phần học phí làm phúc lợi; WorldMap ưu đãi học phí đoàn thể cho CBNV."],
];

export const commitments = [
  { icon: FileText, title: "Hợp đồng và hóa đơn đầy đủ", text: "Hợp đồng dịch vụ đào tạo và hóa đơn hợp lệ theo quy định." },
  { icon: ShieldCheck, title: "Bảo mật thông tin", text: "Bảo mật tài liệu, quy trình, thuật ngữ nội bộ dùng để biên soạn giáo án." },
  { icon: CalendarDays, title: "Linh hoạt điều chỉnh lịch", text: "Bảo lưu/dời buổi khi tăng ca, sự kiện đột xuất (báo trước theo thỏa thuận)." },
  { icon: Award, title: "Chất lượng đầu ra", text: "Phụ đạo bổ sung giúp học viên theo kịp tiến độ lớp." },
];

export const priceNote = "Đơn giá cụ thể được báo riêng theo chương trình, thời lượng (20–36 buổi, 90–120 phút/buổi) và đội ngũ giảng viên. Lớp càng lớn, chiết khấu càng cao.";

// ---------- Phần B · Trường học và giáo viên ----------

// Trang 12
export const schoolTagline = "Đồng hành kiến tạo thế hệ tự tin, hội nhập và thành công · English • Knowledge • Future";

export const pillars = [
  { icon: Scale, title: "Pháp lý minh bạch", text: "Đủ tư cách pháp nhân, hợp đồng thỉnh giảng/liên kết đào tạo rõ ràng, bảo đảm quyền lợi đối tác." },
  { icon: Tv, title: "Cơ sở vật chất và công nghệ", text: "Phòng Standard/Premium, TV tương tác, học liệu trực quan, phần mềm quản lý lớp thông minh." },
  { icon: Headset, title: "Chăm sóc học viên chuyên nghiệp", text: "Lễ tân, tư vấn viên lo trọn khâu tiếp đón, kiểm tra đầu vào, điểm danh, báo cáo tiến bộ cho phụ huynh." },
  { icon: Megaphone, title: "Thương hiệu đồng bộ", text: "Hỗ trợ truyền thông, tuyển sinh, ấn phẩm banner/standee – tăng uy tín với phụ huynh ngay từ đầu." },
];

export const schoolPrograms = [
  { title: "Mầm non và Tiểu học (Kids & Phonics)", text: "8–10 HS/lớp: ngữ âm chuẩn, story-telling, trò chơi ngôn ngữ." },
  { title: "Giao tiếp phản xạ và lấy gốc từ con số 0", text: "Phát âm, cấu trúc câu, thuyết trình nhóm." },
  { title: "Luyện thi Cambridge (Starters – Movers – Flyers) và IELTS", text: "12–15 HS/lớp, cam kết đầu ra theo giai đoạn." },
  { title: "Hoạt động bổ trợ", text: "CLB Tiếng Anh và Diễn xuất, Global Citizens, cuộc thi học bổng, ngày hội ngôn ngữ." },
];

// Trang 13
export const schoolModels = [
  { photo: "giao-vien-ban-ngu" as const, icon: Users, title: "Giáo viên mở lớp / Thỉnh giảng tại WorldMap Edu", text: "WorldMap chuẩn bị sẵn pháp lý, phòng học Standard/Premium, đội ngũ lễ tân – tuyển sinh – CSKH. Giáo viên tập trung chuyên môn và cùng chia sẻ doanh thu minh bạch." },
  { photo: "lop-thieu-nhi" as const, icon: School, title: "Liên kết tiếng Anh tăng cường tại trường học", text: "Mầm non – Tiểu học – THCS: WorldMap cung cấp trọn gói chương trình, giáo trình bản quyền, giáo viên Việt Nam và nước ngoài giảng dạy tại trường theo thời khóa biểu của Ban Giám hiệu." },
  { photo: "co-giao-va-be" as const, icon: CalendarDays, title: "Đồng tổ chức Workshop, Trại hè và Kiểm tra năng lực", text: "Giao lưu cùng giáo viên bản ngữ, kiểm tra đánh giá trình độ chuẩn Cambridge/IELTS miễn phí cho học sinh nhà trường." },
];

export const schoolSupport = [
  { icon: Headset, title: "Vận hành và CSKH", text: "Tiếp phụ huynh, thu học phí, xếp lịch, điểm danh, nhắc lịch, xử lý phản hồi." },
  { icon: Megaphone, title: "Marketing và Tuyển sinh", text: "Ấn phẩm, Fanpage, quảng cáo tuyển sinh, lớp học thử (Demo class), sự kiện trải nghiệm." },
  { icon: BookOpen, title: "Chuyên môn và Học liệu", text: "Giáo trình bản quyền (Phonics, Workbook), ngân hàng đề chuẩn Cambridge/IELTS, workshop chuyên môn định kỳ." },
  { icon: Shirt, title: "Thương hiệu và Hình ảnh", text: "Đồng phục, nhận diện chuyên nghiệp, truyền thông hồ sơ năng lực giáo viên/đối tác." },
];

export const teacherStandard =
  "Tiêu chuẩn giáo viên: giáo viên Việt Nam có chứng chỉ quốc tế (IELTS) và kinh nghiệm dạy trẻ em, luyện thi; giáo viên nước ngoài có bằng đại học, TESOL/CELTA/TEFL và giấy phép lao động hợp lệ.";

// Trang 14
export const compare = [
  ["Pháp lý", "Tự lo đăng ký kinh doanh, thuê mặt bằng, thủ tục thuế.", "Có sẵn pháp nhân, giấy phép đào tạo, hợp đồng thỉnh giảng/liên kết minh bạch."],
  ["Mặt bằng và CSVC", "Tự thuê, tự đầu tư bàn ghế, điều hòa, TV, học liệu.", "Phòng học chuẩn Standard/Premium – đến là dạy ngay."],
  ["Tuyển sinh", "Tự chạy marketing, tự làm Fanpage, tự tư vấn phụ huynh.", "Trung tâm hỗ trợ truyền thông, tuyển sinh với lễ tân và tư vấn viên chuyên nghiệp."],
  ["Thương hiệu", "Xây từ đầu, mất nhiều thời gian để phụ huynh tin tưởng.", "Kế thừa nhận diện WorldMap Edu đồng bộ ngay từ đầu."],
  ["Áp lực vận hành", "Cao – vừa dạy vừa điểm danh, thu phí, CSKH.", "Thấp – giáo viên tập trung chuyên môn, trung tâm lo vận hành."],
  ["Thời gian khởi động", "Thường 3–6 tháng để mở lớp đầu tiên.", "Chỉ 1–2 tuần kể từ khi ký hợp đồng."],
];

export const schoolProcess = [
  { title: "Liên hệ và trao đổi", text: "Khảo sát định hướng, đối tượng học sinh, quy mô lớp." },
  { title: "Thẩm định hồ sơ", text: "Đối chiếu pháp lý, bằng cấp; thống nhất giáo trình, thời khóa biểu." },
  { title: "Ký hợp đồng", text: "Chốt quyền lợi, trách nhiệm, chuẩn chất lượng, báo cáo." },
  { title: "Setup và giảng dạy", text: "Truyền thông khai giảng, bàn giao công cụ, chăm sóc học viên." },
];

export const schoolCertificate =
  "Chứng nhận đầu ra: giấy chứng nhận hoàn thành khóa học WorldMap Edu (cấp độ và đánh giá 4 kỹ năng); hỗ trợ đăng ký, luyện thi Cambridge YLE / IELTS.";

// ---------- Trang 15 · Đối tác lý tưởng ----------
export const idealEnterprise = [
  { icon: Building2, title: "Có đội ngũ Việt – Trung làm việc trực tiếp", text: "Nhà máy, công ty sản xuất, thương mại, dịch vụ cần xóa rào cản ngôn ngữ giữa quản lý Trung Quốc và nhân viên Việt Nam." },
  { icon: Award, title: "Chú trọng chất lượng nhân sự và phúc lợi", text: "Xem đào tạo tiếng Trung là giải pháp giữ chân nhân tài, chuẩn hóa quy trình, tăng năng suất." },
  { icon: Laptop, title: "Sẵn sàng chuẩn hóa giao tiếp và quản trị số", text: "Muốn đào tạo bài bản theo vị trí, theo dõi tiến độ minh bạch qua báo cáo định kỳ." },
  { icon: Handshake, title: "Hướng tới hợp tác thực chất, dài hạn", text: "Tìm đơn vị đào tạo uy tín tại Bắc Ninh để triển khai chương trình theo quý/năm." },
];

export const idealSchools = ["Chung tầm nhìn giáo dục", "Đề cao uy tín và chất lượng", "Sẵn sàng đổi mới, ứng dụng công nghệ", "Tinh thần hợp tác lâu dài"];

export const partnerClosing = "Cùng WorldMap Edu nâng tầm đội ngũ – vững bước vận hành!";
