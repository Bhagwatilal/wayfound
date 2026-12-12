import { img } from "@/assets";

export default function About() {
  return (
    <section className="sec" id="about">
      <div className="rec">
        <div className="collage rv l">
          <div className="ph a"><img src={img.trio} alt="" loading="lazy" /></div>
          <div className="ph c1"><img src={img.lady} alt="" loading="lazy" /></div>
          <div className="ph b"><img src={img.rock} alt="" loading="lazy" /></div>
          <img className="pl" alt="" src={img.plane} />
        </div>
        <div className="rv r">
          <h2>We <b>Recommend</b> Beautiful Destinations Every Month</h2>
          <p className="ap">Wayfound plans every trip with local guides, honest pricing and routes we have walked ourselves, from quiet mountain trails to lively city streets, so each journey feels safe, simple and memorable.</p>
          <div className="af">
            <div className="afl">
              <div className="fc"><img className="fi" src={img.ig} alt="" /><div><b>Trusted travel guide</b><p>Provides reliable information to help travelers plan their trips efficiently and safely.</p></div></div>
              <div className="fc"><img className="fi" src={img.im} alt="" /><div><b>Mission &amp; Vision</b><p>Aims to connect people through positive experiences, helping them see the world differently.</p></div></div>
            </div>
          </div>
          <div className="ab">
            <a className="btn" href="#">Discover More</a>
            <span className="avs">
              {[img.c1, img.c2, img.g3].map((s, i) => <i key={i} style={{ backgroundImage: `url(${s})` }} />)}
            </span>
            <div className="st"><b>3.5k</b><small>HAPPY CUSTOMER</small></div>
          </div>
          <div className="yrs"><em data-count="25">0</em><span>Years of <br />Experience</span></div>
        </div>
      </div>
    </section>
  );
}
