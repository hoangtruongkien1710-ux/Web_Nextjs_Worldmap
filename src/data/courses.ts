// Học phí chép từ ảnh trong Price/. Khách xác nhận giữ nguyên giá (12/2026).
import type { ImageId } from "./images";

export type Table = {
  title: string;
  note?: string;
  columns: string[]; // cột cuối luôn là học phí
  rows: string[][];
};

export type Program = {
  id: "tieng-trung" | "tieng-anh-tre-em" | "ielts" | "toeic"; // cũng là đường dẫn
  photo: ImageId;
  stack: ImageId[]; // hai ảnh chồng nhau
  gallery: ImageId[];
  name: string;
  glyph: string;
  audience: string;
  summary: string;
  from: string;
  intro: string;
  points: string[];
  ladder: { step: string; title: string; detail: string }[];
  tables: Table[];
  notes: string[];
};

const englishNotes = [
  "Học phí trên là giá niêm yết. Ưu đãi áp dụng theo từng thời điểm.",
  "Học viên được xếp lớp theo bài test đầu vào.",
  "Bảng giá áp dụng năm 2026.",
];

export const programs: Program[] = [
  {
    id: "tieng-trung",
    photo: "lop-tieng-trung",
    stack: ["lop-nguoi-lon", "hoi-dap-cap"],
    gallery: ["poster-tieng-trung", "poster-buoi-hoc-hsk"],
    name: "Tiếng Trung",
    glyph: "中",
    audience: "Học sinh, sinh viên, người đi làm",
    summary: "Từ Hán 1 đến Hán 6, giao tiếp công việc, luyện thi HSK và HSKK.",
    from: "2.400.000đ",
    intro: "Lộ trình bài bản từ nền tảng đến chứng chỉ. Chọn học theo cấp độ, học giao tiếp để dùng ngay trong công việc, hoặc luyện thi HSK.",
    points: ["90 phút mỗi buổi", "Giáo trình Hán ngữ cơ sở 6 quyển", "Mua combo được tặng trọn bộ sách", "Có lớp kèm 1–1 theo yêu cầu"],
    ladder: [
      { step: "1", title: "Hán 1 – 2", detail: "40 buổi" },
      { step: "2", title: "Hán 3 – 4", detail: "40 buổi" },
      { step: "3", title: "Hán 5 – 6", detail: "40 buổi" },
      { step: "4", title: "Luyện thi HSK", detail: "HSK 3 đến HSK 6" },
    ],
    tables: [
      {
        title: "Tiếng Trung cơ bản",
        note: "Giáo trình: Hán ngữ cơ sở, bộ 6 quyển",
        columns: ["Khóa học", "Số buổi", "Thời lượng", "Học phí"],
        rows: ["2.400.000đ", "2.700.000đ", "3.000.000đ", "3.300.000đ", "3.600.000đ", "3.900.000đ"].map(
          (price, i) => [`Hán ${i + 1}`, "20 buổi", "90 phút/buổi", price],
        ),
      },
      {
        title: "Gói combo tiết kiệm",
        columns: ["Gói", "Số buổi", "Quà tặng", "Học phí"],
        rows: [
          ["Combo Hán 1 + 2", "40 buổi", "Trọn bộ sách Hán 1 + 2", "4.800.000đ"],
          ["Combo Hán 1 + 2 + 3 + 4", "80 buổi", "Trọn bộ sách Hán 1 – 4", "10.800.000đ"],
        ],
      },
      {
        title: "Giao tiếp và kèm riêng",
        columns: ["Khóa học", "Số buổi", "Giáo trình / quà tặng", "Học phí"],
        rows: [
          ["Giao tiếp cơ bản", "20 buổi", "Tặng giáo trình", "3.750.000đ"],
          ["Giao tiếp nâng cao", "20 buổi", "Tiếng Trung văn phòng, công xưởng. Tặng sách Dương Châu", "5.250.000đ"],
          ["Kèm 1–1", "20 buổi", "Nội dung theo nhu cầu học viên", "7.500.000đ"],
        ],
      },
      {
        title: "Luyện thi HSK & HSKK",
        columns: ["Khóa học", "Số buổi", "Giáo trình", "Học phí"],
        rows: [
          ["HSK 3", "30 buổi", "HSK 3 chuẩn 3.0", "4.500.000đ"],
          ["HSK 4", "30 buổi", "HSK 4 chuẩn 3.0", "6.000.000đ"],
          ["HSK 5", "30 buổi", "HSK 5 chuẩn 3.0", "7.500.000đ"],
          ["HSK 6", "30 buổi", "Đang cập nhật", "9.000.000đ"],
        ],
      },
    ],
    notes: ["Mỗi buổi học 90 phút."],
  },
  {
    id: "tieng-anh-tre-em",
    photo: "co-giao-va-be",
    stack: ["lop-thieu-nhi", "loi-vao"],
    gallery: ["co-giao-va-be", "co-giao-dung-lop", "lop-thieu-nhi"],
    name: "Tiếng Anh trẻ em",
    glyph: "Abc",
    audience: "Trẻ 4–11 tuổi và học sinh THCS",
    summary: "Lộ trình Cambridge: Starters, Movers, Flyers và Pre-IELTS.",
    from: "10.900.000đ",
    intro: "Con đi từng bậc theo chuẩn Cambridge, bắt đầu từ ngữ âm, kể chuyện và trò chơi ngôn ngữ, đến nền tảng để học IELTS.",
    points: ["Lớp 10–15 học viên", "Mỗi tuần 2 buổi", "Giáo trình Academy Stars", "Xếp lớp theo bài test đầu vào"],
    ladder: [
      { step: "1", title: "Pre-Starters", detail: "KID 1" },
      { step: "2", title: "Starters", detail: "KID 2" },
      { step: "3", title: "Movers Foundation", detail: "KID 3" },
      { step: "4", title: "Movers", detail: "KID 4" },
      { step: "5", title: "Flyers", detail: "KID 5" },
      { step: "6", title: "Pre-IELTS Easy", detail: "THCS" },
    ],
    tables: [
      {
        title: "Tiếng Anh trẻ em (4–11 tuổi)",
        note: "Mỗi khóa 96 buổi, 2 buổi/tuần, trong 12 tháng. Lớp 10–15 học viên.",
        columns: ["Chương trình", "Mã lớp", "Giáo trình", "Học phí / khóa"],
        rows: [
          ["KID 1 · Pre-Starters", "KID 1A / 1B", "Academy Stars Starter", "22.800.000đ"],
          ["KID 2 · Starters", "KID 2A / 2B", "Starter Advanced / Academy Stars 1", "22.800.000đ"],
          ["KID 3 · Movers Foundation", "KID 3A / 3B", "Academy Stars 1–2", "22.800.000đ"],
          ["KID 4 · Movers", "KID 4A / 4B", "Academy Stars 3–4", "22.800.000đ"],
          ["KID 5 · Flyers", "KID 5A / 5B", "Academy Stars 5–6", "22.800.000đ"],
        ],
      },
      {
        title: "Nền tảng cho học sinh THCS",
        note: "48 buổi, 2 buổi/tuần, khoảng 6 tháng. Lớp 10–15 học viên.",
        columns: ["Chương trình", "Mã lớp", "Giáo trình", "Học phí / khóa"],
        rows: [["Pre-IELTS Easy", "PRE-IELTS", "Cambridge Foundation", "10.900.000đ"]],
      },
    ],
    notes: englishNotes,
  },
  {
    id: "ielts",
    photo: "hai-ban-viet-bai",
    stack: ["lop-nghe-gop-y", "lop-giao-vien-nuoc-ngoai"],
    gallery: ["giao-vien-ban-ngu", "nhan-chung-nhan", "lop-nghe-gop-y"],
    name: "IELTS",
    glyph: "8.0",
    audience: "Học sinh THCS – THPT",
    summary: "Bốn chặng từ band 0 đến 6.5, có lớp 1–1 luyện đề.",
    from: "8.600.000đ",
    intro: "Mỗi chặng có đích band rõ ràng. Bài test đầu vào giúp học viên bắt đầu đúng chỗ, không học lại điều đã biết.",
    points: ["Lớp 6–12 học viên", "Mỗi tuần 2–3 buổi", "Giáo trình Mindset", "Lớp 1–1 luyện đề và kỹ năng"],
    ladder: [
      { step: "1", title: "Foundation", detail: "Band 0 – 3.5" },
      { step: "2", title: "Mindset 1", detail: "Band 3.5 – 4.5" },
      { step: "3", title: "Mindset 2", detail: "Band 4.5 – 5.5" },
      { step: "4", title: "Mindset 3", detail: "Band 5.5 – 6.5" },
    ],
    tables: [
      {
        title: "Chương trình IELTS",
        columns: ["Khóa học", "Mã lớp", "Mục tiêu", "Thời lượng", "Sĩ số", "Giáo trình", "Học phí / khóa"],
        rows: [
          ["IELTS Foundation", "IELTS FDN", "Band 0 – 3.5", "20 buổi, ~3 tháng", "8–12", "Mindset Foundation", "8.600.000đ"],
          ["IELTS Mindset 1", "IELTS M1", "Band 3.5 – 4.5", "30 buổi, ~4 tháng", "8–12", "Mindset 1", "12.900.000đ"],
          ["IELTS Mindset 2", "IELTS M2", "Band 4.5 – 5.5", "30 buổi, ~4 tháng", "6–10", "Mindset 2", "14.400.000đ"],
          ["IELTS Mindset 3", "IELTS M3", "Band 5.5 – 6.5", "40 buổi, ~5 tháng", "6–10", "Mindset 3", "21.500.000đ"],
        ],
      },
      {
        title: "Kèm riêng",
        columns: ["Khóa học", "Mã lớp", "Thời lượng", "Giáo trình", "Học phí / buổi"],
        rows: [["IELTS 1–1: luyện đề và kỹ năng", "IELTS 1–1", "2 tiếng/buổi, lịch linh hoạt", "Soạn riêng", "1.500.000đ"]],
      },
    ],
    notes: englishNotes,
  },
  {
    id: "toeic",
    photo: "lop-nguoi-lon",
    stack: ["lop-giao-vien-nuoc-ngoai", "hai-ban-viet-bai"],
    gallery: ["lop-nghe-gop-y", "lop-nguoi-lon", "giao-vien-ban-ngu"],
    name: "TOEIC",
    glyph: "750",
    audience: "Sinh viên, người đi làm",
    summary: "Bốn chặng từ mất gốc đến mục tiêu 750 điểm.",
    from: "9.000.000đ",
    intro: "Chọn đích theo yêu cầu tốt nghiệp hoặc công việc, rồi đi từng chặng với mục tiêu điểm cụ thể.",
    points: ["Lớp 10–15 học viên", "4 chặng, 25–50 buổi", "Mục tiêu điểm rõ từng khóa", "Xếp lớp theo bài test đầu vào"],
    ladder: [
      { step: "1", title: "Basic", detail: "0 – 350" },
      { step: "2", title: "Pre TOEIC", detail: "350 – 500" },
      { step: "3", title: "TOEIC A", detail: "500 – 650" },
      { step: "4", title: "TOEIC B", detail: "650 – 750" },
    ],
    tables: [
      {
        title: "Chương trình TOEIC",
        columns: ["Khóa học", "Mục tiêu", "Thời lượng", "Sĩ số", "Học phí / khóa"],
        rows: [
          ["Basic", "0 – 350 điểm", "25 buổi", "10–15", "9.000.000đ"],
          ["Pre TOEIC", "350 – 500 điểm", "30 buổi", "10–15", "15.980.000đ"],
          ["TOEIC A", "500 – 650 điểm", "40 buổi", "10–15", "17.300.000đ"],
          ["TOEIC B", "650 – 750 điểm", "50 buổi", "10–15", "20.000.000đ"],
        ],
      },
    ],
    notes: englishNotes,
  },
];
