"use client";
// Form đăng ký dạng popup: mọi liên kết tới #dang-ky đều mở nó, kể cả khi vào thẳng /tuyen-sinh#dang-ky.
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import RegisterForm from "./RegisterForm";

export default function SignupPopup() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => dialog.current?.open || dialog.current?.showModal();
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest('a[href$="#dang-ky"]')) return;
      e.preventDefault();
      open();
    };
    // Bắt ở pha đầu để chặn trước khi trình duyệt cuộn trang.
    window.addEventListener("click", onClick, true);
    if (location.hash === "#dang-ky") open();
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return (
    // Bấm ra vùng tối bên ngoài thì đóng; phím Esc trình duyệt tự lo.
    <dialog ref={dialog} id="dang-ky" className="popup" aria-labelledby="popup-title" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      <div className="popup-head">
        <h2 id="popup-title">Đăng ký tư vấn</h2>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Đóng"><X size={22} aria-hidden /></button>
      </div>
      <RegisterForm />
    </dialog>
  );
}
