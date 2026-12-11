"""Tạo ảnh/video web từ tệp gốc. Chạy ở thư mục dự án:
pip install pillow opencv-python-headless imageio-ffmpeg && python scripts/media.py
"""
import shutil
import subprocess
from pathlib import Path

import cv2
import imageio_ffmpeg
from PIL import Image, ImageOps

OUT = Path("public/assets")
OUT.mkdir(parents=True, exist_ok=True)
VIDEO = "Picture/Video_world_map.mp4"


def save(im, name, side=2048):
    im.thumbnail((side, side), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", quality=84, method=6)
    print(name, im.size)


# Ảnh lấy từ video (không có chữ đè). left: cắt logo mờ ở góc trái.
cap = cv2.VideoCapture(VIDEO)
for name, sec, left in [
    ("tru-so", 0.0, 0),
    ("giao-vien-ban-ngu", 7.2, 170),
    ("nhan-chung-nhan", 13.5, 170),
    ("lop-nguoi-lon", 15.3, 170),
    ("loi-vao", 2.7, 170),
]:
    cap.set(cv2.CAP_PROP_POS_MSEC, sec * 1000)
    ok, frame = cap.read()
    assert ok, name
    im = Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
    save(im.crop((left, 0, im.width, im.height)), name)

# Thêm khung hình có chữ/nhãn dán ở mép: khung (trái, trên, phải, dưới) theo tỉ lệ.
def crop(im, box):
    l, t, r, b = box
    return im.crop((int(im.width * l), int(im.height * t), int(im.width * r), int(im.height * b)))


for name, sec, box in [
    ("toa-nha", 1.5, (0.09, 0, 1, 0.84)),
    ("hai-ban-viet-bai", 3.3, (0.09, 0, 1, 1)),
    ("co-giao-va-be", 18.0, (0.09, 0, 1, 0.81)),
    ("lop-thieu-nhi", 19.8, (0.09, 0, 1, 0.81)),
]:
    cap.set(cv2.CAP_PROP_POS_MSEC, sec * 1000)
    ok, frame = cap.read()
    assert ok, name
    save(crop(Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)), box), name)

# 5 poster buổi học: chỉ lấy phần ảnh, chữ viết lại trên web (poster có lỗi chính tả).
for n, name, top, bottom in [
    (2, "viet-tu-vung", 425, 1130),
    (3, "hoi-dap-cap", 478, 1130),
    (4, "lop-nghe-gop-y", 478, 1130),
    (5, "lop-luyen-viet", 488, 978),
]:
    im = Image.open(f"Picture/anh_lop_hoc/buoi_hoc_{n}.jpg").convert("RGB")
    save(crop(im, (0, top / 1254, 1, bottom / 1254)), name)

for src, name in [("lophoc_1", "lop-giao-vien-nuoc-ngoai"), ("lophoc_2", "lop-tieng-trung")]:
    im = ImageOps.exif_transpose(Image.open(f"Picture/anh_lop_hoc/{src}.jpg")).convert("RGB")
    save(im, name)

# Poster hoạt động. keep: phần chiều cao giữ lại (bỏ dải địa chỉ cũ ở chân poster).
for src, name, keep in [
    ("anh_khai_giang/face_wm_5", "poster-khai-giang", 0.915),
    ("anh_khai_giang/face_wm_4", "poster-tieng-trung", 1),
    ("anh_lop_hoc/face_wm_2", "poster-buoi-hoc-hsk", 1),
]:
    im = ImageOps.exif_transpose(Image.open(f"Picture/{src}.jpg")).convert("RGB")
    save(im.crop((0, 0, im.width, int(im.height * keep))), name)

shutil.copy("HSNL WorldMap Edu.pdf", OUT / "ho-so-nang-luc-worldmap-edu.pdf")

# Poster kết quả học viên: giữ nguyên cả ảnh (khách muốn ảnh to).
for src, name in [("hoc_vien_1", "hv-dat"), ("hoc_vien_3", "hv-linh"), ("hoc_vien_2", "hv-nguyen"), ("hoc_vien_4", "hv-nghia")]:
    save(Image.open(f"Picture/ket_qua_hoc_vien/{src}.jpg").convert("RGB"), name)

logo = Image.open("Picture/logo.png").convert("RGBA")
save(logo.copy(), "logo", 320)
icon = logo.copy()
icon.thumbnail((192, 192), Image.LANCZOS)
Path("src/app").mkdir(parents=True, exist_ok=True)
icon.save("src/app/icon.png")

og = Image.open(OUT / "tru-so.webp").convert("RGB")
ImageOps.fit(og, (1200, 630)).save(OUT / "og.jpg", quality=85)

# Cắt ở 20,4s: đoạn sau là nền trắng và màn kết sai chính tả.
subprocess.run(
    [imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error", "-i", VIDEO, "-t", "20.4",
     "-vf", "scale=1280:-2", "-c:v", "libx264", "-crf", "27", "-preset", "slow",
     "-c:a", "aac", "-b:a", "96k", "-af", "afade=t=out:st=19.4:d=1",
     "-movflags", "+faststart", str(OUT / "video.mp4")],
    check=True,
)
print("video", (OUT / "video.mp4").stat().st_size // 1024, "KB")

# Ảnh lãnh đạo: cùng tỉ lệ 4:5. Số thứ hai là mép trên khi cắt (px của ảnh gốc).
for src, name, top in [("anh_tuyen.jpg", "lanh-dao-tuyen", 150), ("chi_thuy.webp", "lanh-dao-thuy", 0)]:
    im = ImageOps.exif_transpose(Image.open(f"Picture/lanh_dao/{src}")).convert("RGB")
    h = min(round(im.width * 5 / 4), im.height - top)
    im.crop((0, top, im.width, top + h)).resize((1000, 1250), Image.LANCZOS).save(f"public/assets/{name}.webp", quality=84)

# Cô giáo đứng lớp thiếu nhi: cắt phần ảnh trong poster khai giảng.
im = ImageOps.exif_transpose(Image.open("Picture/anh_khai_giang/face_wm_5.jpg")).convert("RGB")
save(crop(im, (0.125, 0.148, 0.945, 0.43)), "co-giao-dung-lop")
