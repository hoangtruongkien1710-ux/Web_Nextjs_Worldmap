// Kiểm tra dữ liệu form đăng ký, dùng chung cho trình duyệt và máy chủ.
// Các trường trùng cột trong bảng theo dõi của trung tâm (xem deploy/google-sheet.gs).
export const genders = ["Nam", "Nữ"];
export const relations = ["Cha", "Mẹ", "Người giám hộ"];
export const sources = ["Website", "Zalo", "Giới thiệu", "Điện thoại", "Trực tiếp", "Khác"];

export type Lead = {
  name: string;
  birthday: string; // yyyy-mm-dd hoặc rỗng
  gender: string;
  school: string;
  address: string;
  phone: string; // của học sinh
  parentName: string;
  relation: string;
  parentPhone: string;
  course: string;
  source: string;
  consent: boolean;
};
export type LeadErrors = Partial<Record<keyof Lead, string>>;

// Chặn công thức khi dữ liệu vào Google Sheet.
const clean = (v: unknown, max: number) => {
  const s = typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
};
const phoneNumber = (v: unknown) => (typeof v === "string" ? v.replace(/[\s.\-()]/g, "").replace(/^\+?84/, "0") : "");
const oneOf = (v: unknown, list: string[]) => (typeof v === "string" && list.includes(v) ? v : "");

export function parseLead(input: Record<string, unknown>) {
  const lead: Lead = {
    name: clean(input.name, 80),
    birthday: typeof input.birthday === "string" ? input.birthday : "",
    gender: oneOf(input.gender, genders),
    school: clean(input.school, 120),
    address: clean(input.address, 200),
    phone: phoneNumber(input.phone),
    parentName: clean(input.parentName, 80),
    relation: oneOf(input.relation, relations),
    parentPhone: phoneNumber(input.parentPhone),
    course: clean(input.course, 500),
    source: oneOf(input.source, sources) || "Website",
    consent: input.consent === true || input.consent === "on",
  };
  const errors: LeadErrors = {};
  const valid = /^0\d{9}$/;
  const badPhone = "Số điện thoại gồm 10 số, bắt đầu bằng 0";
  if (lead.name.length < 2) errors.name = "Nhập họ tên học sinh, ví dụ: Nguyễn Văn An";
  const born = Date.parse(lead.birthday);
  if (lead.birthday && !(/^\d{4}-\d{2}-\d{2}$/.test(lead.birthday) && born > Date.parse("1930-01-01") && born < Date.now()))
    errors.birthday = "Ngày sinh chưa đúng";
  // Cần ít nhất một số để gọi lại: của học sinh hoặc phụ huynh.
  if (lead.phone && !valid.test(lead.phone)) errors.phone = badPhone;
  else if (!lead.phone && !lead.parentPhone) errors.phone = "Nhập số điện thoại học sinh hoặc phụ huynh";
  if (lead.parentPhone && !valid.test(lead.parentPhone)) errors.parentPhone = badPhone;
  if (!lead.course) errors.course = "Nhập khóa học bạn quan tâm";
  if (!lead.consent) errors.consent = "Đánh dấu đồng ý để trung tâm gọi lại cho bạn";
  return { lead, errors, ok: Object.keys(errors).length === 0 };
}
