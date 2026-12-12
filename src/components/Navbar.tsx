import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTheme } from "@/hooks/useTheme";

import { destinations, tours, categories, posts, guides } from "@/data/content";

type SearchItem = { title: string; kind: string; href: string };
const searchIndex: SearchItem[] = [
  ...destinations.map((d) => ({ title: d.name, kind: "Destination", href: "#dest" })),
  ...tours.map((t) => ({ title: t.name, kind: "Tour", href: "#tours" })),
  ...categories.map((c) => ({ title: c.name, kind: "Category", href: "#categories" })),
  ...posts.map((p) => ({ title: p.title, kind: "Blog", href: "#blog" })),
  ...guides.map((g) => ({ title: g.name, kind: "Guide", href: "#guides" })),
];

const links: [string, string, boolean][] = [
  ["Home", "#top", true],
  ["About", "#about", false],
  ["Destinations", "#dest", true],
  ["Tours", "#tours", true],
  ["Blogs", "#blog", true],
  ["Contact", "#end", false],
];

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [fixed, setFixed] = useState(false);
  const [navH, setNavH] = useState(0);
  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (navRef.current && !fixed) setNavH(navRef.current.offsetHeight);
      setFixed(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [fixed]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 961px)");
    const onMq = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    if (!open && !searchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(() => searchInputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [searchOpen]);

  const trimmedQuery = query.trim().toLowerCase();
  const results = trimmedQuery
    ? searchIndex.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmedQuery) ||
          item.kind.toLowerCase().includes(trimmedQuery)
      )
    : [];

  const goToResult = (href: string) => {
    setSearchOpen(false);
    setQuery("");
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {fixed && <div style={{ height: navH }} aria-hidden="true" />}
      <nav ref={navRef} className={fixed ? "fixed" : undefined}>
      <span className="logo script">Wayfound</span>
      <div className="nav-l">
        {links.map(([t, h]) => (
          <a key={t} href={h}>{t}</a>
        ))}
      </div>
      <div className="nav-r">
        <button
          className="tg"
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={toggle}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="var(--sun)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          )}
        </button>
        <button className="tg" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(true)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
        </button>
        <button
          className="tg nav-burger"
          aria-label="Menu"
          aria-expanded={open}
          style={open ? { visibility: "hidden" } : undefined}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 34 22" width="32" height="22" stroke="#fff" strokeWidth="2">
            <path d="M0 2h34M0 11h34M0 20h34" />
          </svg>
        </button>
      </div>
      {createPortal(
        <div className={`nav-side${open ? " open" : ""}`} aria-hidden={!open}>
          <div className="nav-backdrop" onClick={() => setOpen(false)} />
          <button className="nav-x" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <aside className="nav-drawer" role="dialog" aria-label="Navigation menu">
            <div className="nav-drawer-top">
              <span className="logo script">Wayfound</span>
            </div>
            <div className="nav-drawer-links" role="menu">
              {links.map(([t, h, arrow]) => (
                <a key={t} href={h} role="menuitem" onClick={() => setOpen(false)}>
                  <span>{t}</span>
                  {arrow && (
                    <span className="nav-arr" aria-hidden="true">
                      <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 2l4 4-4 4" />
                      </svg>
                    </span>
                  )}
                </a>
              ))}
            </div>
            <div className="nav-soc">
              <a href="#end" aria-label="Facebook" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.5-1.5h1.6V4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10H7.8v3h2.6v8z" />
                </svg>
              </a>
              <a href="#end" aria-label="Twitter" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M22 5.9a8.2 8.2 0 0 1-2.3.6 4.1 4.1 0 0 0 1.8-2.2 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4 4 0 0 1-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4 11.6 11.6 0 0 0 8.3 20c7.5 0 11.6-6.2 11.6-11.6v-.5A8.3 8.3 0 0 0 22 5.9z" />
                </svg>
              </a>
              <a href="#end" aria-label="LinkedIn" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M6.5 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM4.8 10h3.4v10H4.8zM10.4 10h3.2v1.4h.1a3.5 3.5 0 0 1 3.2-1.7c3.4 0 4 2.2 4 5.1V20h-3.4v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V20h-3.4z" />
                </svg>
              </a>
              <a href="#end" aria-label="Instagram" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </aside>
        </div>,
        document.body
      )}
      {createPortal(
        <div
          className={`search-modal${searchOpen ? " open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
          aria-hidden={!searchOpen}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <button
            className="search-modal-x"
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div className="search-modal-inner">
            <form
              className="search-modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (results[0]) goToResult(results[0].href);
              }}
            >
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                aria-label="Search destinations, tours, blogs, and guides"
              />
              <button className="search-modal-go" type="submit" aria-label="Submit search">
                <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="M15.5 15.5 21 21" />
                </svg>
              </button>
            </form>
            {trimmedQuery && (
              <div className="search-modal-res">
                {results.length > 0 ? (
                  results.slice(0, 6).map((r) => (
                    <button
                      key={`${r.kind}-${r.title}`}
                      type="button"
                      className="search-modal-item"
                      onClick={() => goToResult(r.href)}
                    >
                      <span>{r.title}</span>
                      <small>{r.kind}</small>
                    </button>
                  ))
                ) : (
                  <p className="search-modal-empty">No results found for "{query.trim()}"</p>
                )}
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </nav>
    </>
  );
}
