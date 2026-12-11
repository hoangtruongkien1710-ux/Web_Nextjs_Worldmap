import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLead } from "./lead.ts";

const good = { name: "Nguyễn Văn An", phone: "0984 938 163", course: "IELTS", consent: "on" };

test("nhận dữ liệu đúng, chuẩn hóa số điện thoại", () => {
  assert.equal(parseLead(good).ok, true);
  assert.equal(parseLead({ ...good, phone: "+84 984.938.163" }).lead.phone, "0984938163");
});

test("báo lỗi đúng ô", () => {
  const r = parseLead({ name: "A", phone: "12345" });
  assert.deepEqual(Object.keys(r.errors).sort(), ["consent", "course", "name", "phone"]);
});

test("chặn công thức bảng tính và kiểu dữ liệu lạ", () => {
  assert.equal(parseLead({ ...good, name: "=HYPERLINK(1)" }).lead.name, "'=HYPERLINK(1)");
  assert.equal(parseLead({ ...good, name: { a: 1 } }).ok, false);
});
