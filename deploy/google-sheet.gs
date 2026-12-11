// Nhận đăng ký từ website và ghi vào Google Sheet. Cách cài: xem DEPLOY.md, phần 1.
const TAB = "Đăng ký";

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
    sheet.appendRow(["Thời gian", "Họ và tên", "Số điện thoại", "Khóa học quan tâm", "Đã gọi lại"]);
    sheet.setFrozenRows(1);
  }
  // Dấu ' giữ số 0 đầu của số điện thoại.
  sheet.appendRow([new Date(), chu(d.name), "'" + String(d.phone).replace(/\D/g, ""), chu(d.course), ""]);
}

// Không cho dữ liệu lạ chạy thành công thức trong bảng tính.
function chu(v) {
  const s = String(v || "").slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function traLoi(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

// Chạy hàm này một lần trong trình soạn thảo để cấp quyền và kiểm tra.
function thuNghiem() {
  luu({ name: "Thử nghiệm", phone: "0900000000", course: "Dòng thử, xóa đi được" });
}
