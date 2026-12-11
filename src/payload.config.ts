// Cấu hình trang quản trị. Đổi trường dữ liệu thì chạy:
//   npm run generate:types && npx payload migrate:create <ten> && npm run migrate
import path from "path";
import { fileURLToPath } from "url";
import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { EXPERIMENTAL_TableFeature, lexicalEditor } from "@payloadcms/richtext-lexical";
import { vi } from "@payloadcms/translations/languages/vi";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media, Posts, Users } from "./payload/collections.ts";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: " – Quản trị WorldMap Edu" },
  },
  collections: [Posts, Media, Users],
  db: sqliteAdapter({
    client: { url: process.env.DATABASE_URI || "file:./db/worldmap.db" },
    migrationDir: path.resolve(dirname, "migrations"),
    push: false,
  }),
  // Thêm chèn bảng (Payload không bật sẵn).
  editor: lexicalEditor({ features: ({ defaultFeatures }) => [...defaultFeatures, EXPERIMENTAL_TableFeature()] }),
  i18n: { supportedLanguages: { vi }, fallbackLanguage: "vi" },
  secret: process.env.PAYLOAD_SECRET || "",
  graphQL: { disable: true },
  sharp,
  upload: { limits: { fileSize: 10_000_000 }, abortOnLimit: true },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
});
