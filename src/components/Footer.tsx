import { type FormEvent, useState } from "react";
import { img } from "@/assets";
import SocialIcons from "./SocialIcons";

const cols = [
  {
    title: "Explore",
    items: [
      ["About us", "#about"],
      ["FAQ's", "#steps"],
      ["Services", "#tours"],
      ["Team", "#guides"],
      ["News & Articles", "#blog"],
    ],
  },
  {
    title: "Destinations",
    items: [
      ["Tokyo", "#dest"],
      ["France", "#dest"],
      ["Dubai", "#dest"],
      ["Kenya", "#dest"],
      ["Vietnam", "#dest"],
    ],
  },
  {
    title: "Legal",
    items: [
      ["Terms & Condition", "#end"],
      ["Privacy Policy", "#end"],
      ["Contact", "#end"],
      ["Careers", "#end"],
      ["Help", "#end"],
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="end">
      <div className="ft-bg" style={{ backgroundImage: `url(${img.catbg})` }} aria-hidden="true" />
      <div className="ft-in">
        <div className="ft-brand">
          <div className="ft-logo">
            <span className="logo script">Wayfound</span>
            <svg className="ft-palm" viewBox="0 0 64 54" width="54" height="46" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 46c2-11 2-20-3-29" />
              <path d="M19 17c-6-4-12-2-15 3M19 17c-4-7-10-9-15-6M19 17c4-7 11-7 15-2M19 17c7-2 12 2 14 7M19 17c-8 1-12 6-12 12" />
              <circle cx="44" cy="28" r="8" />
              <path d="M24 44h32M30 49h20M12 48c5-4 13-4 18 0" />
            </svg>
          </div>
          <p>Wayfound is a travel planning agency that specializes in unforgettable journeys and curated local trips.</p>
          <div className="soc ft-soc"><SocialIcons /></div>
        </div>

        <div className="ft-cols">
          {cols.map((col) => (
            <div className="ft-col" key={col.title}>
              <h4>{col.title}</h4>
              {col.items.map(([label, href]) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </div>
          ))}
        </div>

        <div className="ft-contact">
          <a className="ft-ci" href="tel:1236540214">
            <span className="ft-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <b className="script">123 654 0214</b>
          </a>
          <a className="ft-ci" href="mailto:wayfoundinfo@gmail.com">
            <span className="ft-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            <span>wayfoundinfo@gmail.com</span>
          </a>
          <div className="ft-ci">
            <span className="ft-ic" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 10.5L12 3l9 7.5" />
                <path d="M5 9.5V20h5v-6h4v6h5V9.5" />
              </svg>
            </span>
            <span>55/11 ronin tower New York</span>
          </div>
        </div>
      </div>

      <div className="ft-sub">
        <div className="ft-sub-t">
          <h3>Subscribe <b>Now!</b></h3>
          <p>Sign up to receive our weekly newsletter to get the latest updates.</p>
        </div>
        <form className="ft-form" onSubmit={onSubmit}>
          <input
            type="email"
            placeholder={subscribed ? "Thanks for subscribing!" : "Email address..."}
            aria-label="Email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (subscribed) setSubscribed(false);
            }}
          />
          <button type="submit" aria-label="Subscribe">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 21 21" />
            </svg>
          </button>
        </form>
      </div>

      <div className="ft-copy">© 2026 <b>WAYFOUND</b> All Rights Reserved.</div>
    </footer>
  );
}
