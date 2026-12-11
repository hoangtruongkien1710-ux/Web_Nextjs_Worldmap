// Địa chỉ không tồn tại cũng hiện trang 404 có menu và chân trang.
import { notFound } from "next/navigation";

export default function Missing() {
  notFound();
}
