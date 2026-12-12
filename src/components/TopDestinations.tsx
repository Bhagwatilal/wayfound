import { useEffect, useRef, useState } from "react";
import { img } from "@/assets";
import { destinations } from "@/data/content";

export default function TopDestinations() {
  const [order, setOrder] = useState(destinations.map((_, i) => i));
  const [on, setOn] = useState(2);
  const [out, setOut] = useState<number | null>(null);
  const busy = useRef(false);
  const hover = useRef(false);
  const orderRef = useRef(order);
  const onRef = useRef(on);
  orderRef.current = order;
  onRef.current = on;

  // One card at a time: the active card moves one step, the first card collapses and goes to the end.
  const next = () => {
    if (busy.current) return;
    const o = orderRef.current;
    const i = o.indexOf(onRef.current);
    const nx = o[i + 1];
    if (nx === undefined) return;
    setOn(nx);
    if (i + 1 > 2) {
      busy.current = true;
      setOut(o[0]);
      setTimeout(() => {
        setOrder((p) => [...p.slice(1), p[0]]);
        setOut(null);
        busy.current = false;
      }, 750);
    }
  };
  const prev = () => {
    if (busy.current) return;
    busy.current = true;
    const o = orderRef.current;
    const l = o[o.length - 1];
    const i = o.indexOf(onRef.current);
    const np = i > 0 ? o[i - 1] : l;
    setOut(l);
    setOrder([l, ...o.slice(0, -1)]);
    requestAnimationFrame(() => requestAnimationFrame(() => { setOut(null); setOn(np); }));
    setTimeout(() => { busy.current = false; }, 750);
  };
  useEffect(() => {
    const t = setInterval(() => { if (!hover.current) next(); }, 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="dest" id="dest">
      <div className="ph climb"><img src={img.climb} alt="" /></div>
      <div className="dwrap">
        <div className="rv l">
          <h2><b>Most Favorite</b> Tour Places!</h2>
          <p className="dp2">
            Choosing a destination can be exciting but also a bit overwhelming with so many amazing places out there!
            Let's narrow it down a little. Are you dreaming of peaceful nature, buzzing cities, historical wonders, or relaxing beaches?
          </p>
          <div className="hc">
            <span className="avs">
              {[img.c1, img.c2, img.g3].map((s, i) => <i key={i} style={{ backgroundImage: `url(${s})` }} />)}
            </span>
            <div><b>3.5k</b><small>HAPPY CUSTOMER</small></div>
          </div>
          <a className="btn" href="#">View More Destinations</a>
        </div>
        <div className="top rv r">TOP!<span>DESTINATION</span></div>
      </div>
      <div className="tw" onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
        <div className="track">
          {order.map((id) => {
            const d = destinations[id];
            return (
              <div key={id} className={`dc${on === id ? " on" : ""}${out === id ? " out" : ""}`} onMouseEnter={() => out !== id && setOn(id)}>
                <div className="ph"><img src={d.src} alt={d.name} loading="lazy" /></div>
                <h3>{d.name}</h3>
                <small>{d.n} Listing</small>
              </div>
            );
          })}
        </div>
        <button className="arr al" aria-label="Previous" onClick={prev}>‹</button>
        <button className="arr ar" aria-label="Next" onClick={next}>›</button>
      </div>
    </section>
  );
}
