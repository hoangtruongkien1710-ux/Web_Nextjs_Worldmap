// Nhận đăng ký từ website và ghi vào Google Sheet. Cách cài: xem DEPLOY.md, phần 1.
const TAB = "Đăng ký";
const COT = ["Ngày đăng ký", "Họ tên học sinh", "Ngày sinh", "Giới tính", "Trường đang học", "Địa chỉ", "SĐT học sinh", "Họ tên phụ huynh", "Quan hệ", "SĐT phụ huynh", "Khóa học quan tâm", "Nguồn đăng ký"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    luu(JSON.parse(e.postData.contents));
    return traLoi(true);
  } catch (err) {
    console.error(err);
    return traLoi(false);
  } finally {
    lock.releaseLock();
  }
}

function luu(d) {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName(TAB);
  if (!sheet) {
    sheet = file.insertSheet(TAB);
    sheet.appendRow(COT);
    sheet.setFrozenRows(1);
    sheet.getRange("A:A").setNumberFormat("dd/mm/yyyy");
    sheet.getRange("C:C").setNumberFormat("dd/mm/yyyy");
  }
  sheet.appendRow([
    new Date(),
    chu(d.name),
    ngay(d.birthday),
    chu(d.gender),
    chu(d.school),
    chu(d.address),
    so(d.phone),
    chu(d.parentName),
    chu(d.relation),
    so(d.parentPhone),
    chu(d.course),
    chu(d.source),
  ]);
  // appendRow tự thêm giờ vào ô ngày: đặt lại để chỉ hiện ngày.
  sheet.getRange(sheet.getLastRow(), 1).setNumberFormat("dd/mm/yyyy");
}

// Không cho dữ liệu lạ chạy thành công thức trong bảng tính.
function chu(v) {
  const s = String(v || "").slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// Dấu ' giữ số 0 đầu của số điện thoại.
function so(v) {
  const s = String(v || "").replace(/\D/g, "");
  return s ? "'" + s : "";
}

// "2010-07-22" thành ngày thật để lọc và sắp xếp được.
function ngay(v) {
  const m = String(v || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(m[1], m[2] - 1, m[3]) : "";
}

function traLoi(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

// Chạy hàm này một lần trong trình soạn thảo để cấp quyền và kiểm tra.
function thuNghiem() {
  luu({ name: "Thử nghiệm", phone: "0900000000", course: "Dòng thử, xóa đi được", source: "Website" });
}
