import { steps } from "@/data/content";

export default function Steps() {
  return (
    <section className="sec c" id="steps">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <filter id="alpha-clean" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncA type="linear" slope="3.2" intercept="-1.75" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <h2 className="rv">Easy Steps <b>For Bookings</b></h2>
      <p className="sub rv">Three simple steps from idea to boarding pass</p>
      <div className="grid3" style={{ textAlign: "left" }}>
        {steps.map((s, i) => (
          <div key={s.n} className="step rv" style={{ transitionDelay: `${i * 0.15}s` }}>
            <div className="ring"><img src={s.icon} alt="" /></div>
            <div className="num">{s.n}</div>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
