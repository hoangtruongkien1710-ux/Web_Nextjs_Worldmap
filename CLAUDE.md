# WorldMap Edu: website tuyển sinh

Trung tâm ngoại ngữ và kỹ năng tại Bắc Ninh. Trả lời khách bằng tiếng Việt.

## Đọc gì trước

1. `tiendo.md`: đang làm tới đâu (luôn đọc đầu phiên)
2. `Kehoach.md`: chỉ mở mục cần. 2 cấu trúc · 3 màu, phong cách · 4 trang chủ · 5 kỹ thuật · 7 chờ xác nhận · 8 giá và dữ liệu
3. `Kinh_nghiem_web/`: chỉ mở khi cần. `01` giao diện, `02` trải nghiệm, `03` kỹ thuật và VPS

**Không đọc lại** `Price/`, PDF, video: dữ liệu đã có ở Kehoach mục 8. Ngoại lệ: nội dung từng buổi của khóa thiết kế, nhập từ `Price/` ở GĐ 1.

## Công nghệ

Next.js 15.4 App Router (Payload chưa nhận 15.5), React 19, TypeScript 5 (bản 7 không chạy với Next 15). Payload 3 + SQLite **chỉ để đăng tin tức** (`/admin`); mọi nội dung khác sửa trong mã (khách chọn). CSS thuần với biến `:root`. Form → Apps Script → Google Sheet (`GOOGLE_SCRIPT_URL`). `SITE_INDEXING=on` mới cho Google lập chỉ mục.

Lệnh: `npm run dev` (cổng 3100) · `npm run build` · `npm run typecheck` · `npm test` · `npm run migrate` · `npm run seed`

Đổi trường trong `src/payload/collections.ts`: `npm run generate:types`, `npx payload migrate:create <ten>`, `npm run migrate`.

## Phạm vi hiện tại

Chỉ tiếng Anh (trẻ em, IELTS, TOEIC) và tiếng Trung. Thiết kế, kỹ năng để sau.

## Bản đồ mã

Website nhiều trang (khách yêu cầu, **không phải landing page**).

| Tệp | Nội dung |
|---|---|
| `src/app/(site)/` | Toàn bộ trang web công khai (các đường dẫn `src/app/...` dưới đây nằm trong thư mục này, trừ `dang-ky`, `sitemap`, `robots`) |
| `src/app/(payload)/` | Trang quản trị `/admin` và API, do Payload sinh |
| `src/payload.config.ts`, `src/payload/collections.ts` | Cấu hình quản trị: Bài viết, Ảnh, Tài khoản |
| `src/lib/content.ts` | Đọc bài viết từ cơ sở dữ liệu |
| `db/`, `media/` | Dữ liệu và ảnh tải lên (không đưa lên Git) |
| `src/app/(landing)/` | Trang đích `/tuyen-sinh`: ghép các phần của website; Header, Footer nhận menu neo trong trang. Phần trang chủ nằm ở `src/components/home.tsx`, form là popup `SignupPopup.tsx` |
| `src/app/page.tsx` | Trang chủ. H1 là "WorldMap Edu" cỡ lớn (khách yêu cầu) |
| `src/app/{gioi-thieu,hoc-vien,lien-he,chinh-sach-bao-mat}/page.tsx` | Trang đơn |
| `src/app/khoa-hoc/page.tsx`, `khoa-hoc/[slug]/page.tsx` | Danh sách và 4 trang khóa học |
| `src/app/hop-tac/` | Tổng quan, `doanh-nghiep`, `truong-hoc` |
| `src/app/su-kien/` | Mục Sự kiện. Đăng bài trong `/admin` (`src/data/events.ts` chỉ để seed) |
| `src/app/layout.tsx` | Font, metadata, Header + Footer |
| `src/app/{sitemap,robots}.ts`, `not-found.tsx` | SEO, 404 |
| `src/app/globals.css` | Toàn bộ CSS, chia khối theo chú thích |
| `src/app/dang-ky/gui/route.ts` | Nhận form: kiểm tra, ô bẫy, giới hạn IP |
| `src/components/blocks.tsx` | Khối dùng chung: PageHero, HeroShot, Stack, PhotoSlider, ImageBoxes, ClassMoments, PosterRow, Section, ProgramCards, StudentGrid, CampusList, Features, Steps, PriceTable, CtaBand, Photo |
| `src/components/Slider.tsx` | Slide ảnh |
| `src/data/badges.ts` | 3 thẻ slogan trên ảnh đầu mỗi trang |
| `src/components/{Header,Footer,RegisterForm}.tsx` | Menu, chân trang (logo, nút tròn gọi điện mở số, Zalo, Facebook), form |
| `src/data/courses.ts` | Chương trình và **học phí** |
| `src/data/partners.ts` | Nội dung hợp tác |
| `src/data/content.ts` | Lý do chọn, học viên, hỏi đáp, buổi học HSK |
| `src/data/{site,images}.ts` | Hotline, cơ sở, menu · danh sách ảnh theo id |
| `src/lib/lead.ts` (+ test) | Kiểm tra dữ liệu form |
| `DEPLOY.md`, `deploy/` | Cách đưa lên VPS, Nginx, systemd, mã Apps Script |
| `src/components/{JsonLd,Crumbs}.tsx`, `src/data/organization.ts` | Dữ liệu có cấu trúc cho Google: tổ chức, breadcrumb (tên trang khai ở `(site)/layout.tsx`) |
| `scripts/media.py` | Tạo `public/assets/` từ ảnh, video, PDF gốc |

## Quy tắc

- **Nền trắng xuyên suốt.** Sếp của khách không thích các khối nền khác màu xen kẽ. Chỉ footer nền đậm.
- **Chỉ viết điều có thật.** Không dùng "500+ học viên", "50 lớp" (là mục tiêu), "Đảm bảo đỗ" (chưa có điều kiện).
- Chưa đưa Google Maps (nhúng hay liên kết) cho tới khi khách gửi link chuẩn.
- Không dùng `lop_online_*.jpg` (lộ thông tin cá nhân). `face_wm_8` trùng `face_wm_6`.
- Nút chính: nền vàng, chữ navy. Không đặt chữ trắng trên `--sky`.
- Giá và liên hệ chỉ khai báo ở `src/data/`.
- Điện thoại trước. Menu điện thoại là nút ☰ xổ danh sách (khách yêu cầu 12/2026). Không tràn ngang ở 360px.
- Không sửa tệp gốc trong `Picture/`, `Price/`; bản nén để ở `public/assets/`.
- Không đưa lên mạng khi khách chưa đồng ý.

## Viết ít mã (theo Ponytail)

Trước khi viết, hỏi lần lượt và dừng ở bước đầu tiên đủ dùng:
1. Có thật sự cần không? 2. Dự án đã có chưa? 3. Thư viện chuẩn có không? 4. HTML/CSS có sẵn không? 5. Gói đã cài có không? 6. Một dòng được không? 7. Mới viết, ít nhất có thể.

Không bao giờ cắt: kiểm tra dữ liệu vào, xử lý lỗi, bảo mật, khả năng tiếp cận. Logic phức tạp kèm một test nhỏ.

## Cuối mỗi phiên

Cập nhật `tiendo.md` và mục "Bản đồ mã".
