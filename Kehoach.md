# Kế hoạch website WorldMap Edu

Lập ngày 11/12/2026. Trạng thái: đã làm đủ các trang, chờ góp ý. Tiến độ xem `tiendo.md`.

## Quyết định đã chốt (11/12/2026)

- Website nhiều trang, không phải landing page.
- Trang chủ: H1 "WorldMap Edu" thật to. Footer có logo.
- Nền trắng xuyên suốt, không xen kẽ các khối nền màu (thay cho mô tả "nền khối xen kẽ" ở mục 3).
- Học phí giữ nguyên.
- Học viên đồng ý đăng ảnh, tên, trường, điểm.
- Tên và thứ tự cơ sở theo hồ sơ năng lực.
- **Giai đoạn này chỉ làm tiếng Anh (trẻ em, IELTS, TOEIC) và tiếng Trung.** Thiết kế và kỹ năng làm sau (dữ liệu vẫn giữ ở mục 8); trang `/khoa-hoc/thiet-ke` chưa làm.

## 1. Mục tiêu

Website giới thiệu và tuyển sinh cho WorldMap Edu (Bắc Ninh). Mọi trang dẫn tới một trong hai việc: **gọi/Zalo 0984.938.163** hoặc **gửi đăng ký tư vấn**.

| Người xem | Họ cần | Trang trả lời |
|---|---|---|
| Phụ huynh có con 4–15 tuổi | Học gì, bao nhiêu tiền, có tin được không | Tiếng Anh trẻ em, Học viên |
| Học sinh, sinh viên | Lộ trình IELTS/TOEIC, kỹ năng thiết kế | IELTS, TOEIC, Thiết kế |
| Người đi làm, công nhân KCN | Tiếng Trung giao tiếp, HSK | Tiếng Trung |
| Nhân sự doanh nghiệp FDI | Đào tạo tiếng Trung tại nhà máy | Hợp tác doanh nghiệp |
| Trường học, giáo viên | Liên kết, mở lớp | Hợp tác trường học |

## 2. Cấu trúc (menu 6 mục)

| Menu | Đường dẫn | Nội dung |
|---|---|---|
| Trang chủ | `/` | Mục 4 |
| Giới thiệu | `/gioi-thieu` | Là ai, tầm nhìn, sứ mệnh, pháp lý, lãnh đạo, 3 cơ sở, video |
| Khóa học | `/khoa-hoc` | Chọn theo nhu cầu, bảng so sánh học phí |
| | `/khoa-hoc/tieng-trung`, `/tieng-anh-tre-em`, `/ielts`, `/toeic`, `/thiet-ke` | Lộ trình, học phí, giáo trình, đăng ký |
| Học viên | `/hoc-vien` | Kết quả IELTS, ảnh khai giảng, lớp học |
| Hợp tác | `/hop-tac`, `/hop-tac/doanh-nghiep`, `/hop-tac/truong-hoc` | Nội dung hồ sơ năng lực phần A và B |
| Liên hệ | `/lien-he` | Form `#dang-ky`, 3 cơ sở kèm bản đồ |

Thêm `/chinh-sach-bao-mat` và trang 404. Tổng 15 trang.

## 3. Phong cách: "Con đường mở ra thế giới"

Lấy từ chính nhận diện của trung tâm: slogan "Open up the world", logo quả địa cầu, và con đường có ghim bản đồ trên bìa báo giá. Một **đường lộ trình màu vàng có ghim** chạy qua trang chủ, nối các khối. Cùng hình ảnh đó dùng lại thành lộ trình bậc thang ở trang khóa học. Các phần còn lại giữ đơn giản để đường này nổi bật.

### Màu

| Biến | Mã | Dùng cho |
|---|---|---|
| `--navy` | `#0A2472` | Tiêu đề, footer, khối đậm |
| `--blue` | `#1450B8` | Liên kết, nút phụ, icon |
| `--sky` | `#2094D4` | Xanh logo, **chỉ trang trí** (chữ trắng trên màu này không đủ tương phản) |
| `--gold` | `#EAB020` | Vàng logo: nút chính (chữ navy), đường lộ trình |
| `--blue-50` | `#EFF5FC` | Nền khối xen kẽ |
| `--ink` / `--muted` | `#0B1233` / `#4A5270` | Chữ chính / chữ phụ |

Nền trắng, đầu trang sáng.

### Chữ, khoảng cách, nút, mốc màn hình

Theo `Kinh_nghiem_web/01-UI*.md`: Be Vietnam Pro, 17px; khoảng cách khối 44–72px; nút 44–46px; khung 1200px; mốc 1080/960/740/560px.

### Chuyển động

- Đường lộ trình vẽ dần khi cuộn, là hiệu ứng chính duy nhất.
- Thẻ nổi 4px khi rê chuột (chỉ máy có chuột).
- Tắt theo `prefers-reduced-motion`. Nội dung hiện đủ khi chưa có JavaScript.

### Linh vật dê xanh

Dùng ở trang trẻ em, 404, và thông báo gửi form thành công. Không dùng ở trang hợp tác doanh nghiệp.

## 4. Trang chủ

```
┌──────────────────────────────────────────────────┐
│ Logo   Menu 6 mục            0984.938.163 [Đăng ký] │
├──────────────────────────────────────────────────┤
│ 1. Mở ra thế giới bằng    │                        │
│    ngoại ngữ và kỹ năng   │  Ảnh lớp học thật      │
│    [Đăng ký tư vấn] [Gọi] │  ●~~~ đường lộ trình   │
├──────────────────────────────────────────────────┤
│ 2. Bạn muốn học gì?  5 lối đi, kèm giá từ          │
│ 3. Kết quả học viên  8.0 · 7.5 · 7.0 · 7.0         │
│ 4. Video trung tâm 26 giây (bấm mới phát)          │
│ 5. Lộ trình mẫu dạng bậc thang (IELTS)             │
│ 6. Không khí lớp học, khai giảng                   │
│ 7. Dành cho doanh nghiệp | trường học              │
│ 8. Ba cơ sở + bản đồ                               │
│ 9. Câu hỏi thường gặp                              │
│ 10. Form đăng ký                                   │
└──────────────────────────────────────────────────┘
```

Điện thoại: 1 cột, menu là nút ☰ xổ danh sách (khách đổi ý 12/2026, trước đó là lưới 3×2), một nút tròn gọi điện ở góc phải dưới mở số, Zalo, Facebook.

Form chỉ 3 ô: họ tên, số điện thoại, khóa quan tâm (ô tự nhập); kèm ô đồng ý liên hệ.

## 5. Kỹ thuật

| Phần | Chọn | Lý do |
|---|---|---|
| Web | Next.js 15, React 19, TypeScript | Đúng bộ kinh nghiệm đã có |
| Quản trị, cơ sở dữ liệu | **Không dùng** lúc đầu | Nội dung ít đổi; sửa ở tệp dữ liệu. Thêm Payload khi cần tự đăng tin |
| CSS | Một tệp, biến trong `:root` | Không cần thư viện giao diện |
| Xem ảnh lớn, hỏi đáp | `<dialog>`, `<details>` có sẵn | Bớt một thư viện so với bộ kinh nghiệm |
| Icon | `lucide-react` | |
| Form | Route Next → Apps Script → Google Sheet | Có ô bẫy, giới hạn theo IP |
| Ảnh | WebP, tối đa 2048px | Ảnh học phí đang 3–5 MB/ảnh |
| Máy chủ | Ubuntu, Nginx, systemd | Theo `03-KY-THUAT-VA-VPS.md` |

```
src/app/            các trang, route nhận form
src/components/     Header, Footer, PageHero, SectionHead, CourseLadder, PriceTable, RegisterForm, CtaBand
src/data/           site.ts (liên hệ), courses.ts (giá), students.ts, openings.ts, faq.ts
public/assets/      ảnh đã nén, video
scripts/images.py   nén ảnh từ thư mục gốc
```

Học phí hiển thị bằng **bảng chữ** để đọc được trên điện thoại và Google tìm thấy; ảnh báo giá gốc mở xem lớn khi bấm.

Mục tiêu: LCP < 2,5 giây, CLS < 0,1, không tràn ngang ở 360/390/768/1024/1366/1920px, tương phản ≥ 4,5:1. Google bị chặn (`SITE_INDEXING=off`) cho tới khi bạn đồng ý mở.

**Ponytail:** viết ít mã nhất đủ dùng, ưu tiên thứ có sẵn. Không cắt kiểm tra dữ liệu, bảo mật, khả năng tiếp cận. Quy tắc đã ghi trong `CLAUDE.md`.

## 6. Các giai đoạn

| GĐ | Việc | Xong khi |
|---|---|---|
| 1 | Dựng dự án, nén ảnh, nhập dữ liệu khóa học | Build chạy, giá khớp ảnh gốc |
| 2 | **Trang chủ** | **Bạn duyệt phong cách** trước khi làm tiếp |
| 3 | Khóa học (6 trang) | Đủ 15 chương trình |
| 4 | Giới thiệu, Học viên, Hợp tác | Khớp hồ sơ năng lực |
| 5 | Liên hệ, form, chính sách, 404 | Đăng ký thử vào được Google Sheet |
| 6 | Kiểm tra thiết bị, SEO, tốc độ | Đạt mục tiêu ở mục 5 |
| 7 | Đưa lên VPS | Bạn đồng ý, có tên miền và VPS |

## 7. Cần bạn xác nhận

### Còn chờ

1. **"Đảm bảo đỗ\*" HSK:** điều kiện là gì? Chưa đưa lên web.
2. **Lớp IELTS miễn phí:** còn tuyển không? Chưa đưa lên web.
3. **"500+ học viên, 50 lớp"** là mục tiêu 2026–27, không dùng làm số liệu.
4. Ảnh lớp có trẻ em (ảnh phòng học, video): phụ huynh đã đồng ý chưa?

### Ảnh cần lưu ý

- `face_wm_6.jpg` và `face_wm_8.jpg` là **cùng một ảnh**.
- `lop_online_1`, `lop_online_2`: ảnh chụp Zoom mờ, lộ tên người tham gia (nhiều trẻ em), tên trung tâm khác và một số điện thoại. **Không dùng.**
- Ảnh phòng học và ảnh bắt tay trong hồ sơ trông như ảnh dựng. Ưu tiên ảnh thật từ `lophoc_1`, `lophoc_2` và khung hình video.
- Ảnh `anh_khai_giang` đều là poster có chữ: dùng trong lưới hoạt động, không làm ảnh nền.
- Video có nhãn dán hoạt hình và khoảng 6 giây cuối là nền trắng. Dùng được, nên có bản cắt gọn.

### Nếu có thì gửi thêm

Linh vật nền trong suốt · ảnh lớp và cơ sở không chèn chữ · ảnh lãnh đạo · link Facebook · tài khoản Google nhận đăng ký · thông tin VPS và tên miền `worldmapedu.vn`.

## 8. Phụ lục: dữ liệu đã đọc từ tài liệu

Dùng phần này, không cần mở lại ảnh và PDF. Nội dung từng buổi của khóa thiết kế sẽ nhập ở GĐ 1 từ ảnh trong `Price/`.

### Đơn vị

- WorldMap Edu, Trung tâm Ngoại ngữ & Kỹ năng. Công ty TNHH World Map Việt Nam, MST 2301281164.
- Hotline/Zalo 0984.938.163 · worldmapedu.vn · Fanpage WorldMap Edu
- CS1 Võ Cường: 259 Bình Than (gần KCN Quế Võ, Khắc Niệm)
- CS2 Nam Sơn: TDP Lâm Dương (gần KCN Nam Sơn – Hạp Lĩnh)
- CS3 Đại Đồng: Thôn Đại Thượng (gần VSIP, Đại Đồng – Hoàn Sơn, Tiên Sơn)
- Chủ tịch HĐTV: ông Dương Văn Tuyến. Giám đốc Điều hành: bà Vũ Thanh Thuỷ.
- Phòng Standard 15–20m², 8–10 học viên. Phòng Premium 20–25m², 12–15 học viên.

### Tiếng Trung (90 phút/buổi)

| Khóa | Buổi | Học phí (đ) |
|---|---|---|
| Hán 1 / 2 / 3 | 20 | 2.400.000 / 2.700.000 / 3.000.000 |
| Hán 4 / 5 / 6 | 20 | 3.300.000 / 3.600.000 / 3.900.000 |
| Combo Hán 1+2 (tặng sách) | 40 | 4.800.000 |
| Combo Hán 1–4 (tặng sách) | 80 | 10.800.000 |
| Giao tiếp cơ bản (tặng giáo trình) | 20 | 3.750.000 |
| Giao tiếp nâng cao (tặng sách Dương Châu) | 20 | 5.250.000 |
| Kèm 1–1 | 20 | 7.500.000 |
| HSK 3 / 4 / 5 / 6 | 30 | 4.500.000 / 6.000.000 / 7.500.000 / 9.000.000 |

### Tiếng Anh trẻ em (4–11 tuổi)

| Cấp | Chương trình | Giáo trình |
|---|---|---|
| KID 1 | Pre-Starters | Academy Stars Starter |
| KID 2 | Starters | Starter Advanced / Academy Stars 1 |
| KID 3 | Movers Foundation | Academy Stars 1–2 |
| KID 4 | Movers | Academy Stars 3–4 |
| KID 5 | Flyers | Academy Stars 5–6 |

Mỗi cấp: 96 buổi, 2 buổi/tuần, 12 tháng, 10–15 học viên, **22.800.000đ**. Pre-IELTS Easy (THCS): 48 buổi, 2 buổi/tuần, ~6 tháng, **10.900.000đ**, Cambridge Foundation.

Sơ đồ bậc thang trong ảnh bị sai (thiếu KID 4, nhầm mã lớp, "12 buổi/tuần"), bảng trên lấy theo bảng giá.

### IELTS (2–3 buổi/tuần)

| Khóa | Band | Buổi | Thời gian | Sĩ số | Học phí (đ) |
|---|---|---|---|---|---|
| Foundation | 0–3.5 | 20 | ~3 tháng | 8–12 | 8.600.000 |
| Mindset 1 | 3.5–4.5 | 30 | ~4 tháng | 8–12 | 12.900.000 |
| Mindset 2 | 4.5–5.5 | 30 | ~4 tháng | 6–10 | 14.400.000 |
| Mindset 3 | 5.5–6.5 | 40 | ~5 tháng | 6–10 | 21.500.000 |
| 1–1 | tùy chọn | 2 tiếng/buổi | linh hoạt | 1 | 1.500.000/buổi |

### TOEIC (10–15 học viên)

| Khóa | Mục tiêu | Buổi | Học phí (đ) |
|---|---|---|---|
| Basic | 0–350 | 25 | 9.000.000 |
| Pre TOEIC | 350–500 | 30 | 15.980.000 |
| TOEIC A | 500–650 | 40 | 17.300.000 |
| TOEIC B | 650–750 | 50 | 20.000.000 |

### Thiết kế & kỹ năng (11 khóa)

| Khóa | Buổi | Học phí (đ) |
|---|---|---|
| Thiết kế chuyên sâu | 72 (3 tháng) | 15.900.000 |
| Digital Painting toàn diện | 32 (3 tháng) | 14.500.000 |
| UI/UX toàn diện | 24 (3 tháng) | 9.000.000 |
| Photoshop, Illustrator, Canva, PowerPoint, After Effects, Premiere, CapCut, Photography | 8 mỗi khóa | 2.200.000 mỗi khóa |

### Kết quả học viên

| Ảnh | Học viên | Trường | IELTS |
|---|---|---|---|
| hoc_vien_1 (chỉ 590px) | Đinh Quốc Đạt | THPT Lý Thường Kiệt | 8.0 |
| hoc_vien_3 | Lê Phương Linh | THPT Chuyên Bắc Ninh | 7.5 |
| hoc_vien_2 | Dương Thị Nguyên | THPT Tiên Du 1 | 7.0 |
| hoc_vien_4 | Nguyễn Đức Nghĩa | THPT Quế Võ 1 | 7.0 |
