import { tours } from "@/data/content";

export default function Tours() {
  return (
    <section className="sec c" id="tours">
      <h2 className="rv">Explore Popular <b>Tours!</b></h2>
      <p className="sub">A few places worth the flight</p>
      <div className="tours">
        {tours.map((t, i) => (
          <div className="tour rv" key={t.name} style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="ph"><img src={t.src} alt={t.name} loading="lazy" /></div>
            <div className="lab">📍 {t.name}</div>
            <div className="hov">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="pill">8 days, 3 nights</span>
                <b style={{ fontSize: 26 }}>$59<small style={{ fontSize: 12, display: "block" }}>per day</small></b>
              </div>
              <div>
                <b>{t.name}</b>
                <br /><br />
                <button className="pill">Book now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
