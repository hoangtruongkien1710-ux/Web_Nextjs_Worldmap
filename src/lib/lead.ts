// Kiểm tra dữ liệu form đăng ký, dùng chung cho trình duyệt và máy chủ.
export type Lead = { name: string; phone: string; course: string; consent: boolean };
export type LeadErrors = Partial<Record<keyof Lead, string>>;

// Chặn công thức khi dữ liệu vào Google Sheet.
const clean = (v: unknown, max: number) => {
  const s = typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "";
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
};

export function parseLead(input: Record<string, unknown>) {
  const rawPhone = typeof input.phone === "string" ? input.phone.replace(/[\s.\-()]/g, "") : "";
  const lead: Lead = {
    name: clean(input.name, 80),
    phone: rawPhone.replace(/^\+?84/, "0"),
    course: clean(input.course, 500),
    consent: input.consent === true || input.consent === "on",
  };
  const errors: LeadErrors = {};
  if (lead.name.length < 2) errors.name = "Nhập họ và tên, ví dụ: Nguyễn Văn An";
  if (!/^0\d{9}$/.test(lead.phone)) errors.phone = "Số điện thoại gồm 10 số, bắt đầu bằng 0";
  if (!lead.course) errors.course = "Nhập khóa học bạn quan tâm";
  if (!lead.consent) errors.consent = "Đánh dấu đồng ý để trung tâm gọi lại cho bạn";
  return { lead, errors, ok: Object.keys(errors).length === 0 };
}
