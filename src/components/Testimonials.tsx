import { useEffect, useRef, useState } from "react";
import { img } from "@/assets";
import { clients } from "@/data/content";

export default function Testimonials() {
  const [perPage, setPerPage] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 720px)").matches ? 1 : 2
  );
  const pages = Math.ceil(clients.length / perPage);
  const [page, setPage] = useState(0);
  const [fade, setFade] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const tmRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const onChange = () => {
      const next = mq.matches ? 1 : 2;
      setPerPage(next);
      setPage(0);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = tmRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const go = (d: number) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setRevealed(true);
    setFade(true);
    timerRef.current = window.setTimeout(() => {
      setPage((p) => (p + d + pages) % pages);
      setFade(false);
      timerRef.current = null;
    }, 300);
  };

  const safePage = page % pages;
  const shown = clients.slice(safePage * perPage, safePage * perPage + perPage);

  return (
    <section className="sec c" id="tms" style={{ position: "relative" }}>
      <img className="bal" alt="" src={img.balloon} />
      <h2 className="rv">Our Client <b>Says!</b></h2>
      <p className="sub">Words from people who traveled with us</p>
      <div className="tm" ref={tmRef}>
        {shown.map((c, i) => (
          <div key={i} className={`t rv ${i % 2 ? "r" : "l"}${revealed ? " in" : ""}${fade ? " fo" : ""}`}>
            <div className="pw">
              <div className="ph"><img src={c.src} alt={c.name} loading="lazy" /></div>
              <span className="stars">★★★★★</span>
            </div>
            <div className="nr">
              <div>
                <h3 className="script">{c.name}</h3>
                <span className="role">{c.role}</span>
              </div>
              <svg className="qm" viewBox="0 0 56 50" fill="none" stroke="#0b5f68" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 4h22v22c0 12-7 18-18 20v-7c6-1.5 9-5 9-10H3z" />
                <path d="M33 4h22v22c0 12-7 18-18 20v-7c6-1.5 9-5 9-10H33z" />
              </svg>
            </div>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
      <div className="arrows">
        <button className="arr" aria-label="Previous" onClick={() => go(-1)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button className="arr" aria-label="Next" onClick={() => go(1)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
