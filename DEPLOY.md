# Đưa website WorldMap Edu lên mạng

Tệp cấu hình nằm trong `deploy/`. **Không ghi mật khẩu vào tài liệu hay mã nguồn.**

## 1. Nối form đăng ký với Google Sheet

1. Đăng nhập tài khoản Google sẽ nhận đăng ký, tạo một Google Sheet mới (ví dụ "WorldMap – Đăng ký").
2. Trong Sheet: **Tiện ích mở rộng → Apps Script**. Xóa mã có sẵn, dán toàn bộ `deploy/google-sheet.gs`, bấm Lưu.
3. Chọn hàm `thuNghiem` → **Chạy** → cấp quyền. Sheet xuất hiện tab "Đăng ký" có một dòng thử.
4. **Triển khai → Tùy chọn triển khai mới → Ứng dụng web**. "Thực thi dưới dạng": Tôi. "Người có quyền truy cập": **Bất kỳ ai**.
5. Chép địa chỉ kết thúc bằng `/exec` vào biến `GOOGLE_SCRIPT_URL`.
   - Trên máy mình: tạo tệp `.env.local` có một dòng `GOOGLE_SCRIPT_URL=...`, chạy lại web.
   - Trên VPS: sửa `/home/worldmap/config/app.env`, rồi `systemctl restart worldmap`.
6. Gửi thử form trên web, xem dòng mới trong Sheet.

Sửa mã Apps Script sau này phải **triển khai phiên bản mới** thì mới có hiệu lực. Ai biết địa chỉ `/exec` đều ghi được vào Sheet, nên giữ kín.

## 2. Cần chuẩn bị

- VPS Ubuntu 24.04 (1GB RAM trở lên).
- Tên miền (tài liệu này dùng `worldmap.edu.vn`; khác thì sửa trong `deploy/nginx.conf` và `app.env`).
- Một kho GitHub **riêng tư** chứa mã nguồn.

## 3. Cài VPS (làm một lần, bằng root)

```bash
apt-get update && apt-get -y upgrade
# VPS ít RAM phải có swap, nếu không build bị tắt giữa chừng
fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
apt-get install -y nginx ufw fail2ban git
ufw allow 22 && ufw allow 80 && ufw allow 443 && ufw --force enable
```

Cài Node 24 bản chính thức từ nodejs.org vào `/opt/node`, liên kết `node`, `npm`, `npx` vào `/usr/local/bin`.

```bash
adduser --disabled-password --gecos "" worldmap
install -d -o worldmap -g worldmap -m 750 /home/worldmap/config /home/worldmap/data
sudo -u worldmap git clone https://github.com/TAI-KHOAN/REPO.git /home/worldmap/app
cd /home/worldmap/app/deploy
install -o worldmap -g worldmap -m 600 app.env.example /home/worldmap/config/app.env   # rồi điền giá trị thật
cp worldmap.service /etc/systemd/system/
install -m 755 worldmap-deploy.sh /usr/local/bin/worldmap-deploy
cp nginx.conf /etc/nginx/sites-available/worldmap
ln -s /etc/nginx/sites-available/worldmap /etc/nginx/sites-enabled/ && rm -f /etc/nginx/sites-enabled/default
systemctl daemon-reload
worldmap-deploy
systemctl enable --now worldmap
# Chép 3 bài viết có sẵn vào trang quản trị (chỉ làm một lần)
sudo -u worldmap -H bash -c "cd /home/worldmap/app; set -a; . /home/worldmap/config/app.env; set +a; npm run seed"
```

**Tạo tài khoản quản trị ngay, trước khi mở web ra ngoài** (ai vào `/admin` đầu tiên sẽ được tạo tài khoản). Trên máy mình chạy:

```bash
ssh -L 3000:127.0.0.1:3000 root@IP-CUA-VPS
```

Giữ cửa sổ đó, mở http://localhost:3000/admin, nhập email và mật khẩu mạnh. Xong rồi mới chạy trên VPS:

```bash
nginx -t && systemctl reload nginx
```

## 4. Tên miền và HTTPS

Tạo bản ghi A cho `@` và `www` trỏ về IP của VPS, đợi nhận, rồi:

```bash
apt-get install -y certbot python3-certbot-nginx
certbot --nginx -d worldmap.edu.vn -d www.worldmap.edu.vn --redirect
```

## 5. Mở cho Google (chỉ khi đã duyệt nội dung)

1. `app.env`: `SITE_INDEXING=on`.
2. Xóa dòng `X-Robots-Tag` trong `/etc/nginx/sites-available/worldmap`, rồi `nginx -t && systemctl reload nginx`.
3. `worldmap-deploy` (phải build lại).
4. Thêm web vào Google Search Console, gửi `https://worldmap.edu.vn/sitemap.xml`.

## 6. Cập nhật web

| Việc | Làm ở đâu |
|---|---|
| Đăng, sửa, xóa tin tức | `https://worldmap.edu.vn/admin` (bấm xuất bản là hiện ngay) |
| Sửa giao diện, học phí, nội dung các trang | Sửa mã trên máy |

Sau khi sửa mã: `npm run typecheck && npm test && npm run build` → xem thử → commit, push → trên VPS chạy `worldmap-deploy`.

Tin tức trên VPS và trên máy là hai kho riêng. Cập nhật mã **không đụng** tới bài đã đăng trên mạng. Bài đăng thử trên máy không lên mạng.

## 7. Sao lưu tin tức

Mã nguồn đã có bản trên GitHub, đăng ký của khách nằm trong Google Sheet. Còn bài viết và ảnh chỉ nằm trên VPS, nên phải sao lưu:

```bash
apt-get install -y sqlite3
install -d -m 700 /root/backup
cat > /etc/cron.daily/worldmap-backup <<'SH'
#!/bin/sh
d=/root/backup/$(date +%F)
mkdir -p "$d"
sqlite3 /home/worldmap/data/worldmap.db ".backup '$d/worldmap.db'"
tar -czf "$d/media.tar.gz" -C /home/worldmap/data media
find /root/backup -mindepth 1 -maxdepth 1 -mtime +14 -exec rm -rf {} +
SH
chmod +x /etc/cron.daily/worldmap-backup
```

Thỉnh thoảng tải thư mục `/root/backup` về máy.

Quên mật khẩu quản trị: web chưa gửi được email, nên hãy tạo sẵn hai tài khoản (trong `/admin` → Tài khoản quản trị) để người này đặt lại cho người kia.

## 8. Xem lỗi

```bash
systemctl status worldmap nginx
journalctl -u worldmap -n 100 --no-pager
tail -n 50 /var/log/nginx/error.log
free -m; df -h
```

| Hiện tượng | Cách xử |
|---|---|
| Form báo "Chưa gửi được" | Kiểm tra `GOOGLE_SCRIPT_URL`, quyền "Bất kỳ ai", đã triển khai phiên bản mới |
| Build bị tắt giữa chừng | Thiếu RAM: kiểm tra swap |
| Lỗi `PageNotFoundError` khi build | Xóa thư mục `.next` rồi build lại |
