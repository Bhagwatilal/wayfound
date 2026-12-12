import { useEffect, useRef, useState } from "react";
import { img } from "@/assets";
import { vars } from "@/lib/utils";
import Navbar from "./Navbar";
import SplitText from "./SplitText";

export default function Hero() {
  const [travelers, setTravelers] = useState(1);
  const [date, setDate] = useState("");
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  // Ends the dotted flight path exactly on the woman's hand, whatever the screen size.
  useEffect(() => {
    const FX = 0.41, FY = 0.585; // hand position inside the hero image (fractions)
    const lay = () => {
      const fr = frame.current, hi = photo.current, p = path.current;
      const im = hi?.querySelector("img");
      if (!fr || !hi || !p || !im || !im.naturalWidth) return;
      const k = fr.clientWidth / 1800;
      const bw = hi.offsetWidth, bh = hi.offsetHeight, r = im.naturalWidth / im.naturalHeight;
      const dw = Math.min(bw, bh * r), dh = dw / r;
      const hx = ((bw - dw) / 2 + hi.offsetLeft + FX * dw) / k;
      const hy = (hi.offsetTop + FY * dh) / k;
      const sx = 462, sy = 339;
      const f = (a: number, b: number) => `${sx + a} ${sy + b}`;
      p.setAttribute("d", `M${f(0, 0)}C${f(65, 82)} ${f(130, 155)} ${f(225, 195)}C${f(330, 240)} ${f(460, 210)} ${f(590, 200)}C${f(690, 192)} ${hx - 80} ${hy - 60} ${hx} ${hy}`);
    };
    const im = photo.current?.querySelector("img");
    im?.addEventListener("load", lay);
    window.addEventListener("resize", lay);
    const ro = new ResizeObserver(lay);
    if (frame.current) ro.observe(frame.current);
    lay();
    return () => { im?.removeEventListener("load", lay); window.removeEventListener("resize", lay); ro.disconnect(); };
  }, []);
  const bg = `linear-gradient(rgba(8,86,96,.9),rgba(6,72,82,.86)),url(${img.herobg}) center/cover`;
  return (
    <header className="hero" style={{ background: bg }}>
      <div className="frame" ref={frame}>
        <img className="cl" alt="" src={img.cloud} style={vars({ "--w": "150px", top: "1.5vw", "--t": "38s", "--d": "-11s" })} />
        <img className="cl" alt="" src={img.cloud} style={vars({ "--w": "165px", top: "13vw", "--t": "38s", "--d": "-9s" })} />

        <svg className="swoosh sw2" viewBox="0 0 1800 880" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
          <path fill="#f0a21a" fillOpacity=".92" d="M890 0C700 180 565 340 560 480C555 620 700 700 920 712C1260 728 1560 722 1800 780L1800 818C1560 765 1260 770 910 755C640 740 505 640 510 480C515 320 640 150 820 0Z" />
        </svg>
        <svg className="flight" viewBox="0 0 1800 880" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
          <path className="dp" ref={path} d="M462 339C527 421 592 494 687 534C792 579 922 549 1052 539C1152 531 1238 537 1318 597" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeDasharray="14 15" />
          <g className="pln">
            <path fill="#fff" transform="translate(432 300) rotate(-38) scale(4.6) translate(-12 -12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
          </g>
        </svg>

        <Navbar />

        <div className="hero-in" id="top">
          <span className="script disc"><SplitText text="Discover" base={0.3} /></span>
          <div className="big script"><SplitText text="The World" base={0.8} /></div>
          <p className="tag">The Safety of our customers at all stages</p>
          <a className="btn cta" href="#end">Get In Touch</a>
          <div className="search">
            <div>
              <label>Location</label>
              <select>
                <option>New Zealand</option>
                <option>Bali</option>
              </select>
            </div>
            <div>
              <label>Date</label>
              <div className="df">
                <span>{date ? date.split("-").reverse().join("-") : "Date"}</span>
                <svg className="dc-ic" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#888" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <input
                  type="date"
                  aria-label="Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  onClick={(e) => { try { e.currentTarget.showPicker?.(); } catch {} }}
                />
              </div>
            </div>
            <div>
              <label>Traveler</label>
              <div className="stp">
                <b>{travelers}</b>
                <button type="button" aria-label="Fewer" onClick={() => setTravelers((n) => Math.max(1, n - 1))}>—</button>
                <button type="button" aria-label="More" onClick={() => setTravelers((n) => n + 1)}>+</button>
              </div>
            </div>
            <button className="go" aria-label="Search">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#065" strokeWidth="2.6" strokeLinecap="round">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5 21 21" />
              </svg>
            </button>
          </div>
        </div>

        <div className="ph hero-img" ref={photo}><img src={img.hero} alt="Happy traveler on a suitcase" /></div>
        <div className="badge">
          <small className="script">Get Up To</small>
          <b>45%</b>
          <em>Discount</em>
        </div>
      </div>
    </header>
  );
}
