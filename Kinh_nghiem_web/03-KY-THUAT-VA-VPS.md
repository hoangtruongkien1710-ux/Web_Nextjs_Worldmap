# 3. Kỹ thuật xây dựng web và đưa lên VPS

Trong hướng dẫn này thay: `APP` = tên ngắn của dự án, `IP_VPS`, `ten-mien.vn`.

## A. Công nghệ
| Phần | Chọn |
|---|---|
| Web | Next.js 15 (App Router), React 19, TypeScript strict |
| Quản trị nội dung | Payload CMS 3 (chạy chung trong Next.js) |
| Cơ sở dữ liệu | PostgreSQL 16 |
| Node | 24 (ghim phiên bản trong `engines`) |
| Form | Route của Next → Google Apps Script → Google Sheet + Drive |
| Máy chủ | Ubuntu 24.04, Nginx, systemd, Let's Encrypt |

Web chỉ giới thiệu, không cần đăng bài thì bỏ Payload và PostgreSQL, nhẹ hơn nhiều.

## B. Cấu trúc mã
```
src/app/(site)/        trang web (mỗi thư mục một route), layout chung
src/app/(payload)/     /admin và /api (tự sinh, không sửa tay importMap.js)
src/app/dang-ky/gui/   route nhận form
src/app/media/         route phát ảnh tải lên
src/collections/       cấu trúc dữ liệu (Media, News)
src/components/        khối giao diện, site.tsx (menu, liên hệ, footer), CSS
src/lib/               đọc dữ liệu, quét tệp
src/migrations/        thay đổi cơ sở dữ liệu
public/assets/         ảnh tĩnh
```
- Thông tin liên hệ khai báo **một chỗ** (`site.tsx`), mọi nơi gọi lại. Đổi số điện thoại chỉ sửa một tệp. Nhớ rằng số viết cứng trong thông báo lỗi và trong bài viết ở cơ sở dữ liệu phải sửa riêng.
- Dự án nên có: `CLAUDE.md` (quy tắc), `HANDOFF.md` (bàn giao), `tiendo.md` (nhật ký), `DEPLOY.md` (máy chủ). Các tệp này **không chứa mật khẩu**.

## C. Chạy trên máy
```powershell
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3100
npm run typecheck
npm run build
```
Build bản xem thử riêng để không đụng bản đang chạy dev:
```powershell
$env:NEXT_DIST_DIR='.next-preview'; npx next build
```
```powershell
npx next start --port 3200
```
(`next.config` cần đọc `distDir: process.env.NEXT_DIST_DIR || '.next'`.)

## D. Payload CMS
- Đổi collection thì chạy `npm run generate:types`, `npx payload generate:importmap`, `npx payload migrate:create <ten>`. Máy chủ thật dùng migration, không dùng chế độ tự đẩy schema.
- Bật nháp/xuất bản; khách vãng lai chỉ đọc được bài đã xuất bản.
- Tài khoản: khóa 10 phút sau 5 lần sai.
- Ảnh tải lên lưu ở thư mục ngoài mã nguồn (biến `MEDIA_DIR`) và phát qua route riêng, vì Next không phục vụ tệp thêm vào `public/` sau khi build.
- Trang đọc bài đặt `export const dynamic = 'force-dynamic'` để bài mới hiện ngay.
- Có sẵn bài mẫu thì viết script seed chạy lại được mà không tạo trùng.

## E. Form và tải tệp
- Trình duyệt gửi tới route của web; **máy chủ** mới gọi Apps Script. Đường dẫn Apps Script nằm trong biến môi trường, không đưa vào Git và không lộ ra trình duyệt.
- Apps Script: đổi mã xong phải **Triển khai phiên bản mới** thì mới có hiệu lực. Cần cấp quyền Drive bằng cách chạy một hàm thử trong trình soạn thảo. Ghi `console.error` để biết lỗi.
- Kiểm tra ở máy chủ: dữ liệu, tên miền gửi tới, ô bẫy, giới hạn số lần theo IP.
- Tệp tải lên kiểm tra 3 lớp: đuôi tệp cho phép → chữ ký byte đầu tệp khớp đuôi → quét nội dung (macro Office, PDF có JavaScript, tệp thực thi trong docx). ClamAV cần VPS từ 2GB RAM.
- Nginx giới hạn mỗi yêu cầu 20MB; muốn nhận 100MB thì trình duyệt chia đợt khoảng 14MB.
- Không ghi dữ liệu cá nhân vào log.

## F. SEO
- Mỗi trang có tiêu đề, mô tả riêng, canonical.
- `robots.ts`, `sitemap.ts`, Open Graph (ảnh 1200×630), dữ liệu có cấu trúc JSON-LD (Organization, Article). Khi nhúng JSON-LD nhớ thay `<` bằng `<`.
- Biến `SITE_INDEXING` mặc định **tắt**. Chỉ bật khi đã có tên miền, HTTPS và nội dung thật. Biến đọc lúc build nên đổi xong phải build lại.
- Sau khi mở: thêm web vào Google Search Console, gửi `sitemap.xml`.

## G. Git và CI
- `.gitignore`: `.env*`, `.next*`, `node_modules`, `media/`.
- Trước khi push, tìm trong Git xem có lộ link/khóa không.
- GitHub Actions: `npm ci` → `typecheck` → `build` với biến giả, chạy khi push và pull request.

## H. Đưa lên VPS (làm một lần)

### 1. Kết nối bằng khóa SSH
Trên máy mình:
```powershell
ssh-keygen -t ed25519 -f $HOME\.ssh\APP_deploy
```
Chép nội dung tệp `.pub` vào `/root/.ssh/authorized_keys` trên VPS.

### 2. Chuẩn bị máy (bằng root)
```bash
apt-get update && apt-get -y upgrade
# VPS 1GB RAM bắt buộc có swap, nếu không build bị tắt giữa chừng
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
apt-get install -y nginx postgresql ufw fail2ban git
ufw allow 22 && ufw allow 80 && ufw allow 443 && ufw --force enable
```
Cài Node 24 bản chính thức từ nodejs.org vào `/opt/node` (kiểm tra SHA256), liên kết `node`, `npm`, `npx` vào `/usr/local/bin`.

### 3. Người dùng, cơ sở dữ liệu, biến môi trường
```bash
adduser --disabled-password --gecos "" APP
sudo -u postgres createuser --pwprompt APP
sudo -u postgres createdb -O APP -E UTF8 APP
install -d -o APP -g APP -m 750 /home/APP/config /home/APP/media
sudo -u APP git clone https://github.com/TAI-KHOAN/REPO.git /home/APP/app
```
Tạo `/home/APP/config/app.env` (`chmod 600`, chủ sở hữu `APP`), tự đặt giá trị:
```
DATABASE_URI=postgres://APP:MAT_KHAU@127.0.0.1:5432/APP
PAYLOAD_SECRET=CHUOI_NGAU_NHIEN_DAI
SITE_URL=https://ten-mien.vn
SITE_INDEXING=off
MEDIA_DIR=/home/APP/media
GOOGLE_SCRIPT_URL=
```

### 4. Dịch vụ tự chạy: `/etc/systemd/system/APP.service`
```ini
[Unit]
Description=Website APP
After=network.target postgresql.service
Requires=postgresql.service

[Service]
User=APP
Group=APP
WorkingDirectory=/home/APP/app
EnvironmentFile=/home/APP/config/app.env
Environment=NODE_ENV=production
Environment=NODE_OPTIONS=--max-old-space-size=512
ExecStart=/opt/node/bin/node /home/APP/app/node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3000
Restart=always
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

### 5. Lệnh cập nhật một chạm: `/usr/local/bin/APP-deploy` (`chmod +x`)
```bash
#!/usr/bin/env bash
set -euo pipefail
APPDIR=/home/APP/app
ENVF=/home/APP/config/app.env
as_app() { sudo -u APP -H bash -c "set -euo pipefail; cd $APPDIR; set -a; . $ENVF; set +a; export NODE_OPTIONS=--max-old-space-size=1536; $1"; }
echo "== git pull";        sudo -u APP -H git -C "$APPDIR" pull --ff-only origin main
echo "== npm ci";          as_app "npm ci --no-audit --no-fund --loglevel=error"
echo "== payload migrate"; as_app "npx payload migrate"
echo "== build";           as_app "npm run build"
echo "== restart";         systemctl restart APP
for i in $(seq 1 30); do
  code=$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/ || true)
  [ "$code" = 200 ] && { echo "OK"; exit 0; }
  sleep 2
done
echo "LOI: ma $code. Xem: journalctl -u APP -n 100" >&2; exit 1
```
Lần đầu: chạy `APP-deploy`, rồi `systemctl enable --now APP`.

### 6. Nginx: `/etc/nginx/sites-available/APP`
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name ten-mien.vn www.ten-mien.vn;
    client_max_body_size 20m;
    server_tokens off;

    # Đang thử nghiệm thì chặn Google. Khi mở thì xóa dòng này.
    add_header X-Robots-Tag "noindex, nofollow" always;

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml text/plain application/xml;

    # Chưa tạo tài khoản quản trị thì CHƯA mở
    location ~ ^/(admin|api)(/|$) { return 404; }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
```bash
ln -s /etc/nginx/sites-available/APP /etc/nginx/sites-enabled/ && rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```
Lưu ý: nếu trong một `location` có `add_header` riêng thì `add_header` ở ngoài không áp vào đó.

### 7. Tên miền và HTTPS
Tạo bản ghi A cho `@` và `www` trỏ về `IP_VPS`, đợi nhận, rồi:
```bash
apt-get install -y certbot python3-certbot-nginx
certbot --nginx -d ten-mien.vn -d www.ten-mien.vn --redirect
```

### 8. Tạo tài khoản quản trị an toàn
Ai vào `/admin` đầu tiên sẽ thành quản trị. Vì vậy tạo tài khoản qua đường hầm SSH trước:
```powershell
ssh -i $HOME\.ssh\APP_deploy -L 3300:127.0.0.1:3000 root@IP_VPS
```
Mở `http://localhost:3300/admin`, tạo tài khoản, **sau đó** mới bỏ khối chặn `/admin` trong Nginx nếu muốn quản trị từ xa.

### 9. Sao lưu hằng ngày
`/usr/local/bin/APP-backup` (`chmod +x`):
```bash
#!/usr/bin/env bash
set -euo pipefail
DIR=/var/backups/APP
F="$DIR/APP-$(date +%Y%m%d-%H%M%S).sql.gz"
pg_dump --no-owner APP | gzip -9 > "$F.tmp"
mv "$F.tmp" "$F"
ls -1t "$DIR"/APP-*.sql.gz | tail -n +8 | xargs -r rm -f --
```
```bash
install -d -o postgres -g postgres -m 700 /var/backups/APP
echo '30 2 * * * postgres /usr/local/bin/APP-backup' > /etc/cron.d/APP-backup
```
Thư mục ảnh tải lên (`/home/APP/media`) cũng cần sao lưu, và nên tải bản sao về máy khác.

## I. Cập nhật web hằng ngày
1. Sửa trên máy → `typecheck` và `build` → xem thử.
2. Khách đồng ý → commit, `git push`.
3. `ssh ... root@IP_VPS APP-deploy`.
4. Mở web thật kiểm tra.

## J. Lệnh xem lỗi trên VPS
```bash
systemctl status APP nginx postgresql
journalctl -u APP -n 100 --no-pager
tail -n 50 /var/log/nginx/error.log
free -m; df -h
```

## K. Lỗi đã gặp và cách xử
| Hiện tượng | Nguyên nhân, cách sửa |
|---|---|
| `PageNotFoundError /_not-found` khi build | Bộ nhớ đệm cũ: xóa `.next` rồi build lại |
| Build trên VPS bị tắt giữa chừng | Thiếu RAM: thêm swap, tăng `--max-old-space-size` khi build |
| Tiếng Việt lỗi khi ghi vào PostgreSQL trên Windows | Tạo database với `ENCODING 'UTF8' TEMPLATE template0` |
| Bài mới đăng không hiện | Trang bị lưu đệm: đặt `dynamic = 'force-dynamic'` |
| Form báo lỗi dù đã sửa Apps Script | Chưa triển khai phiên bản mới, hoặc chưa cấp quyền Drive |
| Ảnh bị mờ | Ảnh nguồn nhỏ, `quality` thấp hoặc `sizes` quá nhỏ |
| Máy khách báo `DNS_PROBE_FINISHED_BAD_CONFIG` | Lỗi mạng máy đó: `ipconfig /flushdns` hoặc đổi DNS |
| Slide không tự chạy trên máy khách | Windows tắt hiệu ứng (`prefers-reduced-motion`) |

## L. Web nhỏ chỉ đăng tin: SQLite thay PostgreSQL
- Payload + SQLite: dữ liệu là một tệp, không cần cài máy chủ cơ sở dữ liệu.
- Chỉ đưa phần đăng tin vào trang quản trị nếu khách chỉ cần vậy. Hỏi trước khi đưa mọi nội dung vào Payload.
- Bài trên máy mình và trên VPS là **hai bản riêng**. Cập nhật mã không được chép đè cơ sở dữ liệu trên VPS. Nói rõ với khách: đăng bài ở web thật.
- Next 15.4 (Payload chưa nhận 15.5), TypeScript 5 (bản 7 không chạy với Next 15).
- Muốn chèn bảng trong bài: bật `EXPERIMENTAL_TableFeature()` cho trình soạn thảo.

## M. VPS dùng chung nhiều web, không có root
Làm khi máy đã chạy web khác. Khác mục H:
1. **Chỉ xem trước**: web nào đang chạy, cổng nào đã dùng (`ss -tln`), RAM, ổ đĩa, `pm2 list`. Báo khách rồi mới cài.
2. Không khởi động lại máy, không `apt upgrade`, không đụng web khác.
3. Cài trong thư mục người dùng, chạy bằng PM2 ở cổng còn trống:
   ```bash
   pm2 start node_modules/next/dist/bin/next --name APP --max-memory-restart 700M -- start -H 127.0.0.1 -p CONG
   pm2 save    # tự bật lại khi máy khởi động (dịch vụ pm2-TEN_NGUOI_DUNG phải enabled)
   ```
4. Việc cần sudo (Nginx, HTTPS, cài gói): soạn script, khách tự chạy và gõ mật khẩu. Script phải chạy `nginx -t` trước và sau, lỗi thì tự gỡ file vừa thêm. Không xin mật khẩu qua chat.
5. Cài gói bằng apt thì đặt `NEEDRESTART_MODE=l` để không tự khởi động lại dịch vụ của người khác.

Chép cơ sở dữ liệu SQLite lên VPS: tạo bản chụp bằng hàm `backup` của `sqlite3` (Python), đừng chép thẳng tệp đang mở.

## N. Tên miền qua Cloudflare
- Tra `nslookup -type=NS` trước: dùng Cloudflare thì IP trả về là của Cloudflare, không phải VPS.
- Chế độ SSL "Full" mà VPS chưa có khối `443` cho tên miền thì `https` **hiện nhầm web khác** trên cùng máy. Chạy certbot là hết.
- Lấy IP thật của khách để giới hạn gửi form: trong khối `server` thêm `set_real_ip_from` cho từng dải ở cloudflare.com/ips và `real_ip_header CF-Connecting-IP;`.
- Có tên miền rồi thì cho app chỉ nghe `127.0.0.1`, đóng cổng truy cập tạm.
- Đổi `SITE_URL` xong phải build lại.

## O. Sao lưu và chống virus
- Sao lưu SQLite, thư mục ảnh và tệp `.env` vào một tệp nén, crontab hằng ngày, giữ 30 ngày. Kiểm tra `pragma integrity_check`. **Chạy thử ngay** sau khi cài. Mỗi tuần tải một bản về máy khác.
- ClamAV: cài `clamav clamav-freshclam`, không chạy daemon (đỡ tốn RAM), quét hằng tuần lúc đêm bằng `nice`, chỉ báo cáo, không tự xóa. Quét 55.000 tệp mất khoảng 19 phút.

## P. Lỗi và lưu ý thêm
| Hiện tượng | Nguyên nhân, cách sửa |
|---|---|
| Google Sheet hiện cả giờ ở cột ngày | Sau `appendRow` đặt `setNumberFormat("dd/mm/yyyy")` cho ô đó |
| Dữ liệu form bắt đầu bằng `=`, `+` thành công thức | Thêm dấu `'` đằng trước khi ghi vào Sheet |
| Tắt `npm start` rồi mà cổng vẫn bận (Windows) | Tiến trình `node` con còn chạy: `Get-NetTCPConnection -LocalPort CONG` để tìm và tắt |

Kho GitHub để **riêng tư** nếu có ảnh học viên, bảng giá, tài liệu của khách. Không ghi IP và cổng SSH vào tệp trong kho.
