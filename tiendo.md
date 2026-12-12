# Tiến độ website WorldMap Edu

**Đang ở:** khách duyệt giao diện. Phần kỹ thuật đã chuẩn bị xong, **chờ tài khoản Google, VPS, tên miền**.
**Việc tiếp theo:** làm theo `DEPLOY.md`: cài Apps Script → đưa mã lên GitHub riêng tư → VPS → thử máy thật.
**Xem thử:** `npm run dev` → http://127.0.0.1:3100

## Giai đoạn

- [x] GĐ 0: Khảo sát tài liệu, lập kế hoạch
- [x] GĐ 1: Dựng dự án, nén ảnh, nhập dữ liệu Anh – Trung
- [x] GĐ 2: Trang chủ
- [x] GĐ 3: Trang khóa học (Anh – Trung; thiết kế để sau)
- [x] GĐ 4: Giới thiệu, Học viên, Hợp tác
- [ ] GĐ 5: Liên hệ, chính sách, 404, mã Google Sheet **đã xong**; còn cài vào tài khoản Google thật
- [ ] GĐ 6: sitemap, robots, JSON-LD, header bảo mật, đo tốc độ **đã xong**; còn thử máy thật
- [ ] GĐ 7: Đưa lên VPS (đã có `DEPLOY.md` và `deploy/`)

## Chờ khách

- [x] Học phí: giữ nguyên
- [x] Học viên đồng ý đăng ảnh, tên, trường, điểm
- [x] Cơ sở theo hồ sơ năng lực
- [x] Duyệt giao diện
- [ ] Link Google Maps chuẩn của 3 cơ sở (khách sẽ gửi sau; đã gỡ bản đồ và nút chỉ đường)
- [ ] Duyệt trang chính sách bảo mật
- [ ] Hồ sơ năng lực PDF cho tải trên trang Hợp tác: đồng ý không
- [ ] Phụ huynh đồng ý cho ảnh/video có trẻ em
- [ ] Điều kiện "Đảm bảo đỗ" HSK
- [ ] Lớp IELTS miễn phí còn tuyển không
- [x] Link Facebook
- [ ] Tài khoản Google nhận đăng ký, VPS, tên miền

## Nhật ký

### 11/12/2026
- Đọc kinh nghiệm, hồ sơ năng lực, ảnh học phí, ảnh hoạt động, video. Tạo `Kehoach.md`, `tiendo.md`, `CLAUDE.md`.
- Dựng Next.js, làm trang chủ (Anh – Trung). Cắt video còn 20 giây vì màn kết viết sai "WODRLDMAP EDU".
- Đã kiểm: build, typecheck, 3 test form; không tràn ngang ở 360/390/768/1024/1366/1920; tab, form, video, menu điện thoại chạy đúng (Edge giả lập, chưa thử máy thật).
- Form **chưa nhận được đăng ký** vì chưa có `GOOGLE_SCRIPT_URL`; web báo khách gọi điện.
- Khách yêu cầu website nhiều trang: tách thành 13 trang + 404.
- Theo khách: H1 "WorldMap Edu" cỡ lớn ở trang chủ; logo ở footer; bỏ các nền xen kẽ, dùng nền trắng.
- Đã kiểm 13 trang ở 360/768/1366: không tràn ngang, không lỗi JS, không liên kết hỏng.
- Theo khách: kết quả học viên hiện nguyên poster, xếp 2 cột to (thay ảnh chân dung cắt nhỏ). Địa chỉ in trên poster khác hồ sơ (ghi "Cơ sở 2: Đại Đồng").
- Theo khách: ảnh đầu mỗi trang có 3 thẻ slogan kèm icon; thêm slide ảnh (mũi tên, chấm, tự chạy), cụm ảnh chồng nhau, image box; thêm ảnh cắt từ video và poster.
- Theo khách: tạm gỡ Google Maps.
- Theo khách: gộp nút Gọi và Zalo thành nút "Gọi điện", bấm hiện số điện thoại, Zalo, Facebook.
- Đã kiểm: typecheck, build, 3 test; 13 trang ở 360/768/1366 không tràn ngang, không lỗi JS, không ảnh hay liên kết hỏng; slide và nút liên hệ chạy đúng.
- Thêm 5 ảnh lớp học khách gửi (`Picture/anh_lop_hoc/buoi_hoc_1..5.jpg`): mục 4 bước buổi học ở Trang chủ và Khóa học, thêm vào các slide. Ảnh gốc có lỗi: ảnh 2 "đế dễ nhớ", ảnh 5 "Vố Cường".
- Sửa ảnh mờ: khai báo đúng độ rộng ảnh cần tải; bỏ 4 ảnh cắt nhỏ từ poster, thay ảnh nét. Còn mờ nhẹ: ảnh Đinh Quốc Đạt (file gốc chỉ 590px).
- Theo khách: ảnh đầu mỗi trang tự chạy slide; nút nổi đổi chữ thành "Liên hệ".
- Theo khách: form đăng ký đổi "Khóa học quan tâm" thành ô tự nhập, bỏ "Cơ sở gần bạn".
- Theo khách: slide đầu trang chạy 2 giây một ảnh, bỏ nút trái phải.
- Khách thấy ảnh cận cảnh: bỏ ảnh `nhom-hoc-sinh`, thay ảnh toàn lớp trong các slide.
- Theo khách: poster xếp một hàng cao bằng nhau (Học viên, Tiếng Trung).
- Theo khách: thêm mục Sự kiện (`/su-kien`) với 3 bài đầu viết từ poster đã có, chưa ghi ngày. Đăng bài mới bằng cách thêm vào `src/data/events.ts` rồi build lại.
- Khách chê mờ, xấu: bỏ và xóa ảnh `lop-man-hinh` (ảnh 1/5 khách gửi) khỏi web.
- Theo khách: bài viết có cột "Bài mới nhất" bên phải và "Bài viết liên quan" phía dưới.
- Theo khách: làm lại trang Giới thiệu theo mẫu vworldgroup.vn/gioi-thieu (ảnh nền mờ, "Chúng tôi là ai" + bảng thông tin + slide, lãnh đạo, thẻ Sứ mệnh/Tầm nhìn, 3 cột).
- Theo khách: bỏ hàng số liệu ở trang chủ và thẻ "IELTS 8.0" (trang chủ, Học viên).
- Theo khách: thêm mục giới thiệu trung tâm ngay dưới phần đầu trang chủ.
- Theo khách: bỏ thẻ chữ nằm giữa cạnh ảnh đầu trang; còn 2 thẻ (trên phải, dưới trái).
- Theo khách: thêm trang quản trị `/admin` (Payload + SQLite) **chỉ để đăng tin tức**, còn lại sửa trong mã. Thử đăng bài kèm ảnh qua giao diện: hiện ngay trên web; người chưa đăng nhập bị chặn. Bản mã trước khi thêm: `../WorldMap-truoc-payload.tar.gz`.
- Trang quản trị: bật chèn bảng; sửa bảng trong bài hiển thị sai trên điện thoại. Theo khách: thay bài cũ bằng 3 bài tư vấn mẫu (trẻ em, IELTS, tiếng Trung), cần trung tâm đọc duyệt. Bản dữ liệu trước khi xóa bài: `db/worldmap-truoc-khi-xoa-bai.db`.
- Thêm ảnh 2 lãnh đạo (anh Tuyến, chị Thuỷ) vào trang Giới thiệu; ảnh gốc ở `Picture/lanh_dao/`.
- Theo khách: form đăng ký đủ cột như bảng theo dõi của trung tâm (học sinh, phụ huynh, khóa, nguồn); Google Sheet ghi 12 cột đúng thứ tự, không có STT. Đã thử với Sheet giả.
- Đưa mã lên GitHub `hoangtruongkien1710-ux/Web_Nextjs_Worldmap` (kho công khai, khách đã biết).
- Theo khách: thêm trang đích `/tuyen-sinh` (menu, chân trang riêng, form chung). Đã nối `GOOGLE_SCRIPT_URL` thật ở `.env.local`, gửi thử vào Sheet thành công.
- Khách chê trang đích xấu: làm lại bằng đúng các phần của website; form đăng ký chuyển thành popup.
- Theo khách: bỏ bài viết ở trang đích, thêm 2 slide ảnh, hiệu ứng hover/cuộn (`(landing)/landing.css`) và 3 khối nút đăng ký. Bỏ gạch chân vàng dưới "tiếng Anh, tiếng Trung"; ảnh học viên xếp 4 một hàng (cả web).
- Khách thấy ảnh phòng học trống giống ảnh AI: xóa `phong-hoc`, `goc-hoc-tap` khỏi web. Thêm `co-giao-dung-lop` (cắt từ poster khai giảng).
- Kỹ thuật: `deploy/google-sheet.gs`, JSON-LD, header bảo mật, `DEPLOY.md`. Thử form trọn vòng với Sheet giả: ghi đúng. Điện thoại 4G giả lập: LCP 1,5–2,3s; sửa CLS trang Tiếng Trung 0,28 → 0.
- Đưa web lên VPS dùng chung (chạy thử, chưa có tên miền và HTTPS, chưa cho Google lập chỉ mục): PM2 tự khởi động, sao lưu hằng ngày giữ 30 ngày. Chống virus ClamAV chờ khách chạy lệnh sudo. Còn thiếu: tên miền, HTTPS.
- Gắn tên miền worldmap.edu.vn, HTTPS tự gia hạn; đóng cổng truy cập tạm. Chống virus đã cài. Còn chờ khách duyệt để bật SITE_INDEXING=on.
- Theo khách: bỏ thẻ chị Thuỷ ở trang Giới thiệu; sửa icon thẻ ảnh bị cắt ở trang đích.
- Bổ sung bài học của dự án (giao diện, trải nghiệm, VPS) vào `Kinh_nghiem_web/`.
- Theo khách: Tầm nhìn, Sứ mệnh trả về nguyên văn hồ sơ năng lực (trước đó tôi tự đặt tiêu đề và đảo thứ tự). Sửa vài chỗ lệch hồ sơ: cấp độ 3 tiếng Trung, thẻ 1–2 tuần, tên miền mặc định.
- Rà lại toàn bộ chữ lấy từ hồ sơ năng lực: đưa tiêu đề, thứ tự, câu chữ về sát nguyên văn (4 cấp độ, lợi ích, quy trình, tài chính, trụ cột đối tác, pháp lý); bỏ 3 mục tự soạn Kết nối/Đào tạo/Phát triển ở trang Giới thiệu. Quy tắc: nội dung từ tài liệu khách thì giữ nguyên văn, không tự đặt tiêu đề.
- Bổ sung bài học giữ nguyên văn tài liệu khách vào `Kinh_nghiem_web/02-UX`.
- Theo khách: bỏ thanh nút dưới đáy điện thoại (Liên hệ, Đăng ký); còn một nút tròn gọi điện ở góc phải dưới, giống nhau trên máy tính, điện thoại và trang đích. Bấm vào mở số điện thoại, Zalo, Facebook.
- Theo khách: menu điện thoại đổi sang nút ☰ xổ danh sách (≤960px); đã sửa CLAUDE.md, Kehoach.md, Kinh_nghiem_web/02.
- Sửa lỗi CSS do tôi làm hỏng khi bỏ mục Kết nối/Đào tạo/Phát triển (khối Tầm nhìn, bảng thông tin bị hẹp trên điện thoại). Đã thêm cách kiểm tra cột hẹp vào Kinh_nghiem_web/01.
- Theo khách: phần giới thiệu WorldMap (trang Giới thiệu, trang chủ, trang đích) dùng đúng 2 đoạn văn của hồ sơ năng lực, in đậm "WorldMap Edu" và "chiếc cầu nối".
- Theo khách: trang hợp tác doanh nghiệp (phần A, trang 5–11) và trường học (phần B, trang 12–14) làm đủ ý, đúng thứ tự và nguyên văn hồ sơ; trang Hợp tác thêm "Đối tác lý tưởng" (trang 15). Dữ liệu ở `src/data/partners.ts`.
- Theo khách: trang khóa học thêm mục "Học tại WorldMap được gì?" (4 khóa, theo hồ sơ), Tiếng Anh trẻ em thêm "Con học gì" + hoạt động ngoại khóa, IELTS thêm cột mã lớp, các khóa tiếng Anh ghi "Bảng giá áp dụng năm 2026".
- SEO theo SEO.md: tiêu đề, mô tả 100–160 ký tự có từ khóa từng trang; BreadcrumbList (Crumbs.tsx); dữ liệu tổ chức cả trang đích; robots chặn /admin, /api khi mở. Còn chờ: www→không www (script ~/www-ve-khong-www.sh trên VPS, cần sudo), mã xác minh Search Console, mã GA4, Google Business Profile, bật SITE_INDEXING=on khi sếp duyệt.
