import { useEffect, useRef, useState } from "react";
import { img } from "@/assets";
import { categories } from "@/data/content";

export default function Categories() {
  const N = categories.length;
  const [a, setA] = useState(0);
  const [shown, setShown] = useState(0);
  const [fade, setFade] = useState(false);
  const hover = useRef(false);
  const go = (d: number) => setA((x) => (x + d + N) % N);

  useEffect(() => {
    const t = setInterval(() => { if (!hover.current) go(1); }, 5000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    setFade(true);
    const t = setTimeout(() => { setShown(a); setFade(false); }, 280);
    return () => clearTimeout(t);
  }, [a]);

  const pos = (i: number) => {
    const r = (i - a + N) % N;
    return r === 0 ? "p0" : r === 1 ? "p1" : r === 2 ? "p2" : r === N - 1 ? "pm" : "ph0";
  };
  const bg = `linear-gradient(rgba(255,255,255,.55),rgba(60,154,176,.35)),url(${img.catbg}) center/cover`;

  return (
    <section className="cat" id="categories" style={{ background: bg }}>
      <div className="cat-in" onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
        <div className={`cat-text${fade ? " sw" : ""}`}>
          <h3>{categories[shown].name}</h3>
          <p>{categories[shown].text}</p>
          <a className="btn" href="#tours">View More</a>
        </div>
        <div className="cat-stage">
          {categories.map((c, i) => (
            <div key={c.name} className={`cc ${pos(i)}`} onClick={() => pos(i) === "p1" && go(1)}>
              <div className="cim"><img src={c.src} alt={c.name} loading="lazy" /></div>
              <div className="cl2">{c.name}</div>
            </div>
          ))}
          <button className="arr al" aria-label="Previous" onClick={() => go(-1)}>‹</button>
          <button className="arr ar" aria-label="Next" onClick={() => go(1)}>›</button>
        </div>
      </div>
      <div className="cat-title">
        <small>Wonderful Place For You</small>
        <h2>TOUR CATEGORIES</h2>
      </div>
    </section>
  );
}
