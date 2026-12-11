// Chép các bài trong src/data/events.ts vào cơ sở dữ liệu. Chạy: npm run seed
// Bài trùng đường dẫn thì bỏ qua, nên không ghi đè bài đã sửa trong /admin.
import path from "node:path";
import { getPayload } from "payload";
import config from "../src/payload.config.ts";
import { posts } from "../src/data/events.ts";
import { images, type ImageId } from "../src/data/images.ts";

const payload = await getPayload({ config });

const uploaded = new Map<ImageId, number>();
async function upload(name: ImageId): Promise<number> {
  const found = uploaded.get(name);
  if (found) return found;
  const old = (await payload.find({ collection: "media", where: { filename: { equals: `${name}.webp` } }, limit: 1 })).docs[0];
  if (old) return old.id;
  const doc = await payload.create({ collection: "media", data: { alt: images[name].alt }, filePath: path.resolve("public/assets", `${name}.webp`) });
  uploaded.set(name, doc.id);
  return doc.id;
}

// Định dạng của trình soạn thảo Lexical.
const block = { direction: "ltr" as const, format: "" as const, indent: 0, version: 1 };
const text = (t: string) => ({ type: "text", text: t, detail: 0, format: 0, mode: "normal", style: "", version: 1 });
// "[chữ](/đường-dẫn)" thành liên kết.
const inline = (t: string) =>
  t.split(/(\[[^\]]+\]\([^)]+\))/).filter(Boolean).map((part) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? { ...block, type: "link", version: 3, fields: { linkType: "custom", url: link[2], newTab: false }, children: [text(link[1])] } : text(part);
  });
const paragraph = (t: string) => ({ ...block, type: "paragraph", textFormat: 0, children: inline(t) });
const list = (items: string[]) => ({
  ...block,
  type: "list",
  listType: "number",
  tag: "ol",
  start: 1,
  children: items.map((t, i) => ({ ...block, type: "listitem", value: i + 1, children: inline(t) })),
});

const heading = (t: string) => ({ ...block, type: "heading", tag: "h2", children: [text(t)] });
const table = (lines: string[]) => ({
  ...block,
  type: "table",
  children: lines.map((line, row) => ({
    ...block,
    type: "tablerow",
    children: line.slice(2).split(" | ").map((cell) => ({ ...block, type: "tablecell", headerState: row === 0 ? 1 : 0, colSpan: 1, rowSpan: 1, backgroundColor: null, children: [paragraph(cell)] })),
  })),
});
const node = (t: string) => {
  if (t.startsWith("### ")) return { ...heading(t.slice(4)), tag: "h3" };
  if (t.startsWith("## ")) return heading(t.slice(3));
  if (t.startsWith("- ")) return { ...list(t.split("\n").map((x) => x.slice(2))), listType: "bullet", tag: "ul" };
  if (t.startsWith("| ")) return table(t.split("\n"));
  return paragraph(t);
};

// Tạo bài cuối trước để bài đầu danh sách là bài mới nhất.
for (const p of [...posts].reverse()) {
  if ((await payload.count({ collection: "posts", where: { slug: { equals: p.slug } } })).totalDocs) continue;
  const cover = await upload(p.cover);
  const photos: number[] = [];
  for (const id of p.photos) photos.push(await upload(id));
  await payload.create({
    collection: "posts",
    data: {
      title: p.title,
      slug: p.slug,
      summary: p.summary,
      cover,
      photos,
      content: { root: { ...block, type: "root", children: p.body.map(node) } },
      _status: "published",
    },
  });
}

console.log("Đã nạp xong dữ liệu ban đầu.");
process.exit(0);
