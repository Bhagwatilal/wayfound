import { img } from "@/assets";
import { guides } from "@/data/content";
import SocialIcons from "./SocialIcons";

export default function Guides() {
  return (
    <section className="sec" id="guides">
      <div className="c">
        <h2 className="rv"><b>Meet With</b> Tour Guide</h2>
        <p className="sub rv">Local experts who know the way</p>
      </div>
      <div className="guides">
        <div className="blob rv l">
          <svg className="brush" viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <filter id="rg" x="-12%" y="-12%" width="124%" height="124%">
                <feTurbulence type="fractalNoise" baseFrequency=".03 .05" numOctaves="3" seed="4" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="30" />
              </filter>
              <filter id="rg2" x="-14%" y="-14%" width="128%" height="128%">
                <feTurbulence type="fractalNoise" baseFrequency=".05 .08" numOctaves="2" seed="9" result="n" />
                <feDisplacementMap in="SourceGraphic" in2="n" scale="64" />
              </filter>
            </defs>
            <circle cx="300" cy="300" r="262" fill="#ffa90f" opacity=".55" filter="url(#rg2)" />
            <circle cx="300" cy="300" r="250" fill="#ffa90f" filter="url(#rg)" />
          </svg>
          <img className="lm" alt="" src={img.lm} />
          <div className="gt">
            <span className="mw script">Meet with</span>
            <span className="eg script">Expert guide</span>
          </div>
          <img className="ex" alt="" src={img.expert} />
        </div>
        <div className="g4">
          {guides.map((g, i) => (
            <div className="gc rv" key={g.name} style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="ph"><img src={g.src} alt={g.name} loading="lazy" /></div>
              <div className="soc"><SocialIcons /></div>
              <b>{g.name}</b>
              <div className="role">Tourist Guide</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
