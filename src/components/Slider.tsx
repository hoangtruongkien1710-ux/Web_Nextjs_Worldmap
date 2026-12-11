"use client";
// Slide ảnh: vuốt được nhờ scroll-snap của trình duyệt; nút và chấm ở dưới.
import { Children, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Slider({ children, label, delay = 3500 }: { children: React.ReactNode; label: string; delay?: number }) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((n + slides.length) % slides.length) * el.clientWidth, behavior: reduce ? "instant" : "smooth" });
  };

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(index + 1), delay);
    return () => clearTimeout(t);
  });

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription="slide ảnh"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div
        className="slider-track"
        ref={track}
        tabIndex={0}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {slides.map((s, i) => <div className="slide" key={i}>{s}</div>)}
      </div>
      <div className="slider-nav">
        <button type="button" className="slider-arrow" onClick={() => go(index - 1)} aria-label="Ảnh trước"><ChevronLeft size={22} aria-hidden /></button>
        <div className="slider-dots">
          {slides.map((_, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={`Ảnh ${i + 1}`} aria-current={i === index ? "true" : undefined} />
          ))}
        </div>
        <button type="button" className="slider-arrow" onClick={() => go(index + 1)} aria-label="Ảnh sau"><ChevronRight size={22} aria-hidden /></button>
      </div>
    </div>
  );
}
