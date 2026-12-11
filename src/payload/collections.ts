// Trang /admin dùng để đăng tin tức. Mặc định chỉ người đã đăng nhập mới ghi được.
import type { CollectionConfig } from "payload";
import { slugify } from "../lib/slug.ts";

const everyone = () => true;

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Tài khoản", plural: "Tài khoản quản trị" },
  auth: { maxLoginAttempts: 5, lockTime: 10 * 60 * 1000 },
  admin: { useAsTitle: "email", group: "Hệ thống" },
  fields: [],
};

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Ảnh", plural: "Thư viện ảnh" },
  admin: { group: "Nội dung" },
  access: { read: everyone },
  upload: {
    staticDir: process.env.MEDIA_DIR || "media",
    // Không nhận SVG: tệp SVG có thể chứa mã độc.
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
    resizeOptions: { width: 2048, height: 2048, fit: "inside", withoutEnlargement: true },
    formatOptions: { format: "webp", options: { quality: 84 } },
  },
  fields: [{ name: "alt", label: "Mô tả ảnh", type: "text", required: true, admin: { description: "Ví dụ: Lớp tiếng Trung buổi tối" } }],
};

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Bài viết", plural: "Bài viết (Sự kiện)" },
  admin: { useAsTitle: "title", defaultColumns: ["title", "date", "_status"], group: "Nội dung" },
  defaultSort: "-date",
  versions: { drafts: true, maxPerDoc: 10 },
  // Khách chỉ đọc được bài đã xuất bản.
  access: { read: ({ req }) => (req.user ? true : { _status: { equals: "published" } }) },
  fields: [
    { name: "title", label: "Tiêu đề", type: "text", required: true },
    {
      name: "slug",
      label: "Đường dẫn",
      type: "text",
      unique: true,
      index: true,
      admin: { position: "sidebar", description: "Để trống thì tự tạo từ tiêu đề." },
      hooks: { beforeValidate: [({ value, data }) => slugify(value || data?.title || "") || undefined] },
    },
    { name: "date", label: "Ngày đăng", type: "date", defaultValue: () => new Date().toISOString(), admin: { position: "sidebar", date: { displayFormat: "dd/MM/yyyy" } } },
    { name: "summary", label: "Tóm tắt", type: "textarea", required: true, admin: { description: "Một hai câu, hiện ở danh sách bài." } },
    { name: "cover", label: "Ảnh đại diện (ảnh ngang)", type: "upload", relationTo: "media", required: true },
    { name: "content", label: "Nội dung", type: "richText" },
    { name: "photos", label: "Ảnh cuối bài", type: "upload", relationTo: "media", hasMany: true },
  ],
};
