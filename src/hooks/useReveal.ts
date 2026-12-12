import { useEffect } from "react";

/** Scroll reveal (.rv → .in) and count-up numbers ([data-count]). */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".rv").forEach((e) => io.observe(e));

    const co = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        const end = Number(el.dataset.count || 0);
        const suf = el.dataset.suf || "";
        const t0 = performance.now();
        const f = (t: number) => {
          const p = Math.min((t - t0) / 1500, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(f);
        };
        requestAnimationFrame(f);
        co.unobserve(el);
      })
    );
    document.querySelectorAll("[data-count]").forEach((e) => co.observe(e));

    return () => {
      io.disconnect();
      co.disconnect();
    };
  }, []);
}
