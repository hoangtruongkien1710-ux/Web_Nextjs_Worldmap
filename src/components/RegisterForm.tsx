"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { genders, parseLead, relations, sources, type LeadErrors } from "@/lib/lead";
import { site } from "@/data/site";

export default function RegisterForm({ course = "" }: { course?: string }) {
  const [errors, setErrors] = useState<LeadErrors>({});
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const form = useRef<HTMLFormElement>(null);

  const showErrors = (found: LeadErrors) => {
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const check = parseLead(data);
    setMessage("");
    showErrors(check.errors);
    if (!check.ok) return;
    setState("sending");
    try {
      const res = await fetch("/dang-ky/gui", { method: "POST", body: JSON.stringify(data) });
      const json = await res.json();
      if (json.ok) return setState("done");
      setMessage(json.message);
      showErrors(json.errors ?? {});
    } catch {
      setMessage(`Mất kết nối. Vui lòng thử lại hoặc gọi ${site.phone}.`);
    }
    setState("idle");
  }

  const field = (name: keyof LeadErrors) => ({
    name,
    id: `f-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
  });
  const error = (name: keyof LeadErrors) =>
    errors[name] && <p className="field-error" id={`e-${name}`}>{errors[name]}</p>;

  const input = (name: keyof LeadErrors, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, wide = false) => (
    <div className={wide ? "field field-wide" : "field"}>
      <label htmlFor={`f-${name}`}>{label}</label>
      <input {...field(name)} {...props} />
      {error(name)}
    </div>
  );
  const select = (name: keyof LeadErrors, label: string, options: string[], empty?: string) => (
    <div className="field">
      <label htmlFor={`f-${name}`}>{label}</label>
      <select {...field(name)}>
        {empty && <option value="">{empty}</option>}
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
  const phone = { type: "tel", inputMode: "tel" as const, placeholder: "09xx xxx xxx" };

  return (
    <div className="form-card">
      {/* Giữ form trong trang (ẩn) để khung không đổi chiều cao khi gửi xong. */}
      <form ref={form} onSubmit={submit} noValidate style={{ visibility: state === "done" ? "hidden" : undefined }}>
        <p className="form-group field-wide">Học sinh</p>
        {input("name", "Họ tên học sinh *", { autoComplete: "name", placeholder: "Nguyễn Văn An", maxLength: 80 }, true)}
        {input("birthday", "Ngày sinh", { type: "date" })}
        {select("gender", "Giới tính", genders, "Chọn")}
        {input("school", "Trường đang học", { placeholder: "Tên trường, hoặc “Đã đi làm”", maxLength: 120 })}
        {input("phone", "Số điện thoại học sinh", phone)}
        {input("address", "Địa chỉ", { autoComplete: "street-address", placeholder: "Phường/xã, tỉnh", maxLength: 200 }, true)}

        <p className="form-group field-wide">Phụ huynh <small>Cần ít nhất một số điện thoại: của học sinh hoặc phụ huynh.</small></p>
        {input("parentName", "Họ tên phụ huynh", { maxLength: 80 }, true)}
        {select("relation", "Quan hệ", relations, "Chọn")}
        {input("parentPhone", "Số điện thoại phụ huynh", phone)}

        <p className="form-group field-wide">Đăng ký</p>
        <div className="field field-wide">
          <label htmlFor="f-course">Khóa học quan tâm *</label>
          <textarea {...field("course")} defaultValue={course} rows={2} maxLength={500} placeholder="Ví dụ: Tiếng Trung giao tiếp, học buổi tối" />
          {error("course")}
        </div>
        {select("source", "Bạn biết trung tâm qua đâu?", sources)}

        <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
        <div className="field field-wide">
          <label className="consent">
            <input {...field("consent")} type="checkbox" />
            <span>
              Tôi đồng ý để WorldMap Edu lưu thông tin trên và liên hệ tư vấn.{" "}
              <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>
            </span>
          </label>
          {error("consent")}
        </div>
        <div className="field field-wide">
          {message && <p className="form-message" role="alert">{message}</p>}
          <button className="btn btn-gold" disabled={state === "sending"}>
            {state === "sending" ? "Đang gửi…" : "Gửi đăng ký"}
          </button>
        </div>
      </form>
      {state === "done" && (
        // Form dài: cuộn tới lời xác nhận để người gửi nhìn thấy.
        <div className="form-done" role="status">
          <div ref={(el) => el?.scrollIntoView({ block: "center" })}>
            <CircleCheck size={56} aria-hidden />
            <h3>Đã nhận đăng ký của bạn</h3>
            <p>Trung tâm sẽ gọi lại để tư vấn. Cần gấp, bạn gọi <a href={site.tel}>{site.phone}</a>.</p>
          </div>
        </div>
      )}
    </div>
  );
}
