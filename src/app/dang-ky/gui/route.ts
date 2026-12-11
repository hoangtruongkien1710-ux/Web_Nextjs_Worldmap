import { NextResponse } from "next/server";
import { parseLead } from "@/lib/lead";
import { site } from "@/data/site";

const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const fail = (status: number, message: string, errors?: object) =>
  NextResponse.json({ ok: false, message, errors }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== req.headers.get("host")) return fail(403, "Yêu cầu không hợp lệ.");

  const raw = await req.text();
  if (raw.length > 4000) return fail(413, "Dữ liệu quá lớn.");
  let body: Record<string, unknown>;
  try {
    body = Object(JSON.parse(raw));
  } catch {
    return fail(400, "Dữ liệu không đọc được.");
  }

  // Ô bẫy: người thật không thấy nên không điền.
  if (body.website) return NextResponse.json({ ok: true });

  const { lead, errors, ok } = parseLead(body);
  if (!ok) return fail(422, "Vui lòng kiểm tra lại các ô được đánh dấu.", errors);

  // Nginx đặt X-Real-IP.
  if (limited(req.headers.get("x-real-ip") ?? "local"))
    return fail(429, `Bạn gửi hơi nhiều lần. Vui lòng gọi ${site.phone}.`);

  const unavailable = `Chưa gửi được đăng ký. Vui lòng gọi hoặc nhắn Zalo ${site.phone}.`;
  const url = process.env.GOOGLE_SCRIPT_URL;
  if (!url) return fail(503, unavailable);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(15000),
    });
    const data = (await res.json()) as { ok?: boolean };
    if (!res.ok || !data.ok) throw new Error(`status ${res.status}`);
  } catch (e) {
    console.error("Gửi đăng ký lỗi:", e instanceof Error ? e.message : e);
    return fail(502, unavailable);
  }
  return NextResponse.json({ ok: true });
}
