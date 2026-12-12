"use client";
// Breadcrumb cho Google (BreadcrumbList): Trang chủ › Mục › Trang. Chỉ ghi các đường dẫn đã có tên trong `labels`.
import { usePathname } from "next/navigation";
import JsonLd from "./JsonLd";

export default function Crumbs({ base, labels }: { base: string; labels: Record<string, string> }) {
  const parts = (usePathname() ?? "/").split("/").filter(Boolean);
  const paths = parts.map((_, i) => "/" + parts.slice(0, i + 1).join("/"));
  if (!parts.length || paths.some((p) => !labels[p])) return null;
  const items = [{ name: labels["/"], path: "/" }, ...paths.map((p) => ({ name: labels[p], path: p }))];
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: new URL(x.path, base).href })),
      }}
    />
  );
}
