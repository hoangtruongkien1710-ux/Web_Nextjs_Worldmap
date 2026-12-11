"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { parseLead, type LeadErrors } from "@/lib/lead";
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

  return (
    <div className="form-card">
      {/* Giữ form trong trang (ẩn) để khung không đổi chiều cao khi gửi xong. */}
      <form ref={form} onSubmit={submit} noValidate style={{ visibility: state === "done" ? "hidden" : undefined }}>
        <div className="field">
          <label htmlFor="f-name">Họ và tên</label>
          <input {...field("name")} autoComplete="name" placeholder="Nguyễn Văn An" />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="f-phone">Số điện thoại</label>
          <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="09xx xxx xxx" />
          {error("phone")}
        </div>
        <div className="field field-wide">
          <label htmlFor="f-course">Khóa học quan tâm</label>
          <textarea {...field("course")} defaultValue={course} rows={3} maxLength={500} placeholder="Ví dụ: Em muốn học tiếng Trung giao tiếp vào buổi tối" />
          {error("course")}
        </div>
        <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
        <div className="field field-wide">
          <label className="consent">
            <input {...field("consent")} type="checkbox" />
            <span>
              Tôi đồng ý để WorldMap Edu liên hệ tư vấn theo số điện thoại trên.{" "}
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
        <div className="form-done" role="status">
          <CircleCheck size={56} aria-hidden />
          <h3>Đã nhận đăng ký của bạn</h3>
          <p>Trung tâm sẽ gọi lại để tư vấn. Cần gấp, bạn gọi <a href={site.tel}>{site.phone}</a>.</p>
        </div>
      )}
    </div>
  );
}
