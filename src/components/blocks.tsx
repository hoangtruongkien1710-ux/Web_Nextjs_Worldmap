// Khối dùng chung cho các trang.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Baby, Check, Languages, MapPin, MessageCircle, Phone, Target, Briefcase, BookOpen, Ear, MessagesSquare, PenLine, type LucideIcon } from "lucide-react";
import Slider from "./Slider";
import type { Badge } from "@/data/badges";
import { programs, type Table } from "@/data/courses";
import { students } from "@/data/content";
import { images, img, type ImageId, type Img } from "@/data/images";
import { campuses, site } from "@/data/site";

export function Photo({ id, sizes = "(max-width: 740px) 90vw, 560px", priority, className }: { id: Img; sizes?: string; priority?: boolean; className?: string }) {
  const { src, w, h, alt } = img(id);
  return <Image className={className} src={src} alt={alt} width={w} height={h} sizes={sizes} quality={85} priority={priority} />;
}

// Ảnh bị cắt cho vừa khung (object-fit: cover) phải tải rộng hơn khung, nếu không sẽ mờ.
// frame: tỉ lệ khung (rộng/cao), width: bề rộng khung.
const cover = (id: Img, frame: number, width: number) => Math.round(width * Math.max(1, img(id).w / img(id).h / frame));

export function Head({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function Section({ title, sub, id, children }: { title?: string; sub?: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        {title && <Head title={title} sub={sub} />}
        {children}
      </div>
    </section>
  );
}

// Slide ảnh tự chạy, có các thẻ slogan nổi xung quanh.
export function HeroShot({ photos, badges }: { photos: ImageId[]; badges: Badge[] }) {
  return (
    <div className="shot">
      <Slider label="Ảnh đầu trang" delay={2000}>
        {photos.map((id, i) => <Photo key={id} id={id} sizes={`(max-width: 960px) ${cover(id, 4 / 3, 95)}vw, ${cover(id, 4 / 3, 600)}px`} priority={i === 0} />)}
      </Slider>
      <ul>
        {badges.map(([Icon, title, sub], i) => (
          <li key={title} className={`badge badge-${i + 1}`}>
            <span><Icon size={22} aria-hidden /></span>
            <p><strong>{title}</strong><small>{sub}</small></p>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Hai ảnh chồng lên nhau.
export function Stack({ ids: [back, front] }: { ids: ImageId[] }) {
  return (
    <div className="stack">
      <Photo id={back} className="stack-back" sizes={`(max-width: 740px) ${cover(back, 4 / 3, 90)}vw, ${cover(back, 4 / 3, 560)}px`} />
      <Photo id={front} className="stack-front" sizes={`(max-width: 740px) ${cover(front, 4 / 3, 60)}vw, ${cover(front, 4 / 3, 360)}px`} />
    </div>
  );
}

export function PhotoSlider({ ids, label }: { ids: ImageId[]; label: string }) {
  return (
    <Slider label={label}>
      {ids.map((id) => <Photo key={id} id={id} sizes={`(max-width: 740px) ${cover(id, 4 / 3, 95)}vw, ${cover(id, 16 / 9, 960)}px`} />)}
    </Slider>
  );
}

type Box = { photo: Img; icon: LucideIcon; title: string; text?: string; points?: string[]; href?: string; cta?: string; price?: string };

// Thẻ ảnh: ảnh trên, icon đè mép ảnh, số thứ tự, tiêu đề gạch vàng, danh sách.
export function ImageBoxes({ items, cols = 3 }: { items: Box[]; cols?: 2 | 3 | 4 }) {
  const frame = cols === 2 ? 16 / 9 : 3 / 2;
  return (
    <ul className={`boxes cards-${cols}`}>
      {items.map(({ photo, icon: Icon, title, text, points, href, cta, price }, i) => {
        const body = (
          <>
            <div className="box-photo">
              <Photo id={photo} sizes={`(max-width: 740px) ${cover(photo, frame, 95)}vw, (max-width: 1080px) ${cover(photo, frame, 50)}vw, ${cover(photo, frame, cols === 2 ? 580 : 380)}px`} />
              <span className="box-icon"><Icon size={24} aria-hidden /></span>
            </div>
            <div className="box-body">
              <span className="box-num" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              {text && <p>{text}</p>}
              {points && (
                <ul>{points.map((t) => <li key={t}><BadgeCheck size={18} aria-hidden /> {t}</li>)}</ul>
              )}
              {price && <p className="program-price">Từ <strong>{price}</strong></p>}
              {cta && <span className="program-go">{cta} <ArrowRight size={18} aria-hidden /></span>}
            </div>
          </>
        );
        return (
          <li key={href ?? title} className="box">
            {href ? <Link href={href}>{body}</Link> : <div>{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}

// Nội dung lấy từ bộ 5 ảnh trung tâm gửi.
export function ClassMoments() {
  return (
    <Section title="Từ một câu ngắn đến một cuộc hội thoại tự tin" sub="Những khoảnh khắc học tập thực tế tại WorldMap Edu.">
      <ImageBoxes
        cols={4}
        items={[
          { photo: "viet-tu-vung", icon: BookOpen, title: "Khởi động từ chủ đề gần gũi", text: "Học viên bắt đầu với từ vựng quen thuộc để dễ nhớ, dễ nói và dễ áp dụng vào lớp học." },
          { photo: "hoi-dap-cap", icon: MessagesSquare, title: "Thực hành hỏi – đáp theo cặp", text: "Không chỉ chép mẫu. Học viên luyện phản xạ qua trao đổi trực tiếp và đặt thêm câu hỏi." },
          { photo: "lop-nghe-gop-y", icon: Ear, title: "Lắng nghe phản hồi trong lớp", text: "Giáo viên góp ý về phát âm, cách diễn đạt và giúp học viên hiểu vì sao mình cần sửa." },
          { photo: "lop-luyen-viet", icon: PenLine, title: "Nói lại bằng lời của mình", text: "Cuối buổi, học viên thử nói lại. Mỗi buổi học là một bước nhỏ để tự tin hơn." },
        ]}
      />
    </Section>
  );
}

// Poster bày một hàng cao bằng nhau mà không cắt mất chữ: bề rộng chia theo tỉ lệ rộng/cao.
export function PosterRow({ ids }: { ids: ImageId[] }) {
  return (
    <div className="posters">
      {ids.map((id) => (
        // Bấm để mở ảnh cỡ lớn.
        <a key={id} href={`/assets/${id}.webp`} target="_blank" rel="noopener" style={{ "--r": images[id].w / images[id].h } as React.CSSProperties}>
          <Photo id={id} sizes="(max-width: 740px) 95vw, 580px" />
        </a>
      ))}
    </div>
  );
}

export function PageHero({ title, lead, photos, badges, crumbs = [], children }: { title: string; lead: string; photos?: ImageId[]; badges?: Badge[]; crumbs?: { href: string; label: string }[]; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className={`wrap page-hero-grid${photos ? "" : " no-photo"}`}>
        <div>
          <nav className="crumbs" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link>
            {crumbs.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}
          </nav>
          <h1>{title}</h1>
          <p>{lead}</p>
          {children && <div className="actions">{children}</div>}
        </div>
        {photos && <HeroShot photos={photos} badges={badges ?? []} />}
      </div>
    </section>
  );
}

export function CtaBand({ title = "Chưa biết nên bắt đầu từ đâu?", text = "Gọi hoặc để lại số điện thoại, trung tâm giúp bạn chọn đúng lớp." }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-row">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">
          <Link className="btn btn-gold btn-lg" href="/lien-he#dang-ky">Đăng ký tư vấn</Link>
          <a className="btn btn-line btn-lg" href={site.tel}><Phone size={18} aria-hidden /> {site.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function ContactAside({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{text}</p>
      <a className="signup-phone" href={site.tel}><Phone aria-hidden /> {site.phone}</a>
      <a className="signup-zalo" href={site.zalo} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden /> Nhắn Zalo</a>
      <a className="signup-zalo" href={site.facebook} target="_blank" rel="noopener noreferrer"><span className="fb-icon" aria-hidden>f</span> Facebook</a>
    </div>
  );
}

const programIcons = { "tieng-trung": Languages, "tieng-anh-tre-em": Baby, ielts: Target, toeic: Briefcase };

export function ProgramCards({ exclude }: { exclude?: string }) {
  return (
    <ImageBoxes
      cols={exclude ? 3 : 4}
      items={programs.filter((p) => p.id !== exclude).map((p) => ({
        photo: p.photo,
        icon: programIcons[p.id],
        title: p.name,
        points: p.points.slice(0, 3),
        price: p.from,
        href: `/khoa-hoc/${p.id}`,
        cta: "Xem lộ trình",
      }))}
    />
  );
}

export function StudentGrid() {
  return (
    <ul className="student-grid">
      {students.map((s) => (
        <li key={s.name} className="student">
          {/* Tên, trường, điểm nằm sẵn trong ảnh. Bấm để xem cỡ lớn. */}
          <a href={`/assets/${s.img}.webp`} target="_blank" rel="noopener">
            <Image src={`/assets/${s.img}.webp`} alt={`${s.name}, ${s.school}, đạt IELTS ${s.score}`} width={s.size} height={s.size} sizes="(max-width: 740px) 90vw, 590px" quality={85} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export function CampusList() {
  return (
    <ol className="campus-line">
      {campuses.map((c) => (
        <li key={c.id}>
          <span className="campus-pin"><MapPin size={22} aria-hidden /></span>
          <h3>{c.name}</h3>
          <p>{c.address}</p>
          <p className="muted">{c.near}</p>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} name="faq">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Features({ items, cols = 4 }: { items: { icon: LucideIcon; title: string; text: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`cards cards-${cols}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="card">
          <Icon size={28} aria-hidden />
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="ticks">
      {items.map((t) => <li key={t}><Check size={18} aria-hidden /> {t}</li>)}
    </ul>
  );
}

export function Steps({ items }: { items: { title: string; text: string; tag?: string }[] }) {
  return (
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          {s.tag && <span className="tag">{s.tag}</span>}
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function PriceTable({ table: t }: { table: Table }) {
  return (
    <div className="price-card">
      {/* Bảng chữ (không có cột học phí) cho phép xuống dòng. */}
      <table className={t.columns.at(-1)?.startsWith("Học phí") ? undefined : "plain"}>
        <caption>
          {t.title}
          {t.note && <small>{t.note}</small>}
        </caption>
        <thead>
          <tr>{t.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {t.rows.map((r) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {r.slice(1).map((cell, i) => (
                <td key={i} data-label={t.columns[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
