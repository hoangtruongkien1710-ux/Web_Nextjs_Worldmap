import { test } from "node:test";
import assert from "node:assert/strict";
import { parseLead } from "./lead.ts";

const good = { name: "Nguyễn Văn An", phone: "0984 938 163", course: "IELTS", consent: "on" };

test("nhận dữ liệu đúng, chuẩn hóa số điện thoại", () => {
  assert.equal(parseLead(good).ok, true);
  assert.equal(parseLead({ ...good, phone: "+84 984.938.163" }).lead.phone, "0984938163");
  assert.equal(parseLead(good).lead.source, "Website");
});

test("chỉ cần số của học sinh hoặc phụ huynh", () => {
  assert.equal(parseLead({ ...good, phone: "", parentPhone: "0984938163" }).ok, true);
  assert.ok(parseLead({ ...good, phone: "" }).errors.phone);
  assert.ok(parseLead({ ...good, parentPhone: "123" }).errors.parentPhone);
});

test("báo lỗi đúng ô", () => {
  const r = parseLead({ name: "A", phone: "12345", birthday: "2999-01-01" });
  assert.deepEqual(Object.keys(r.errors).sort(), ["birthday", "consent", "course", "name", "phone"]);
});

test("chặn công thức bảng tính, giá trị ngoài danh sách và kiểu dữ liệu lạ", () => {
  assert.equal(parseLead({ ...good, address: "=HYPERLINK(1)" }).lead.address, "'=HYPERLINK(1)");
  assert.equal(parseLead({ ...good, gender: "=1", source: "abc" }).lead.gender, "");
  assert.equal(parseLead({ ...good, name: { a: 1 } }).ok, false);
});
