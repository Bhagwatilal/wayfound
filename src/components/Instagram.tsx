import { type CSSProperties, useEffect, useRef, useState } from "react";
import { img } from "@/assets";
import { insta } from "@/data/content";

const CONFETTI = [
  { tx: -115, ty: -135, r: -240, d: 0, c: "#ffa90f" },
  { tx: -92, ty: -165, r: 190, d: 0.05, c: "#84d100" },
  { tx: -68, ty: -145, r: -160, d: 0.1, c: "#ff5c7c" },
  { tx: -46, ty: -180, r: 260, d: 0.03, c: "#3ec6ff" },
  { tx: -22, ty: -155, r: -210, d: 0.12, c: "#0b5f68" },
  { tx: 4, ty: -185, r: 175, d: 0.04, c: "#ffd166" },
  { tx: 28, ty: -160, r: -250, d: 0.09, c: "#ff5c7c" },
  { tx: 52, ty: -175, r: 220, d: 0.02, c: "#84d100" },
  { tx: 76, ty: -145, r: -180, d: 0.11, c: "#3ec6ff" },
  { tx: 102, ty: -162, r: 245, d: 0.06, c: "#ffa90f" },
  { tx: 120, ty: -130, r: -200, d: 0.14, c: "#0b5f68" },
  { tx: -104, ty: -115, r: 170, d: 0.22, c: "#ffd166" },
  { tx: -74, ty: -168, r: -270, d: 0.28, c: "#3ec6ff" },
  { tx: -36, ty: -142, r: 210, d: 0.25, c: "#ffa90f" },
  { tx: -8, ty: -172, r: -190, d: 0.3, c: "#84d100" },
  { tx: 20, ty: -140, r: 235, d: 0.24, c: "#0b5f68" },
  { tx: 48, ty: -166, r: -220, d: 0.32, c: "#ffd166" },
  { tx: 84, ty: -125, r: 195, d: 0.27, c: "#ff5c7c" },
];

export default function Instagram() {
  const [arrived, setArrived] = useState(false);
  const instaRef = useRef<HTMLDivElement>(null);
  const vanRef = useRef<HTMLImageElement>(null);
  const islRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = instaRef.current;
    const v = vanRef.current;
    const l = islRef.current;
    if (!box || !v || !l) return;

    const getStopX = () => {
      const br = box.getBoundingClientRect();
      const vr = v.getBoundingClientRect();
      const lr = l.getBoundingClientRect();
      if (vr.width === 0 || lr.width === 0) return null;
      return lr.left - br.left - vr.width + 24;
    };

    let phase: "approaching" | "welcoming" | "cruising" = "approaching";
    let raf = 0;
    let resumeTimer: number | null = null;

    const park = () => {
      const stopX = getStopX();
      if (stopX === null) return false;
      v.style.translate = `${stopX}px 0`;
      phase = "welcoming";
      setArrived(true);
      return true;
    };

    const onResize = () => {
      if (phase !== "welcoming") return;
      const stopX = getStopX();
      if (stopX !== null) v.style.translate = `${stopX}px 0`;
    };
    window.addEventListener("resize", onResize);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const waitPark = () => {
        if (!park()) raf = requestAnimationFrame(waitPark);
      };
      raf = requestAnimationFrame(waitPark);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", onResize);
      };
    }

    const startDrive = () => {
      let x: number | null = null;
      let last = performance.now();
      const speed = 115;

      const step = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const vr = v.getBoundingClientRect();
        const br = box.getBoundingClientRect();
        const stopX = getStopX();

        if (stopX !== null && vr.width > 0) {
          if (x === null) {
            x = -vr.width * 0.75;
          }
          x += speed * dt;

          if (phase === "approaching" && x >= stopX) {
            x = stopX;
            v.style.translate = `${x}px 0`;
            phase = "welcoming";
            setArrived(true);
            resumeTimer = window.setTimeout(() => {
              setArrived(false);
              phase = "cruising";
              last = performance.now();
              raf = requestAnimationFrame(step);
            }, 1800);
            return;
          }

          if (phase === "cruising" && x > br.width + 20) {
            x = -vr.width - 20;
            phase = "approaching";
          }

          v.style.translate = `${x}px 0`;
        }
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      startDrive();
      return () => {
        cancelAnimationFrame(raf);
        if (resumeTimer !== null) window.clearTimeout(resumeTimer);
        window.removeEventListener("resize", onResize);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          startDrive();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(box);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      if (resumeTimer !== null) window.clearTimeout(resumeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="insta c" ref={instaRef}>
      <div style={{ width: "100%", fontWeight: 500, marginBottom: 14 }}>Follow Instagram</div>
      {insta.map((src, i) => (
        <div className="ph" key={i}><img src={src} alt="" loading="lazy" /></div>
      ))}
      <img ref={vanRef} className="van" alt="" src={img.van} />
      <div ref={islRef} className="isl-box">
        {arrived && (
          <div className="confetti" aria-hidden="true">
            {CONFETTI.map((p, i) => (
              <i
                key={i}
                className={`cf${i % 3 === 0 ? " rnd" : ""}`}
                style={
                  {
                    "--tx": `${p.tx}px`,
                    "--ty": `${p.ty}px`,
                    "--r": `${p.r}deg`,
                    "--d": `${p.d}s`,
                    "--c": p.c,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}
        <svg className={`wl${arrived ? " show" : ""}`} viewBox="0 0 260 110" overflow="visible" aria-hidden={!arrived}>
          <defs>
            <path id="wl-arc" d="M 18,96 A 118,76 0 0,1 242,96" />
          </defs>
          <text className="wl-txt">
            <textPath href="#wl-arc" startOffset="50%" textAnchor="middle">Welcome!</textPath>
          </text>
        </svg>
        <img className="isl" alt="" src={img.isl} />
      </div>
    </div>
  );
}
