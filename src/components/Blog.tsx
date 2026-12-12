import { posts } from "@/data/content";

export default function Blog() {
  return (
    <section className="blog" id="blog">
      <div className="c" style={{ marginBottom: 40 }}>
        <h2 className="rv">Latest <b>Blogs</b></h2>
      </div>
      <div className="tours" style={{ maxWidth: 1050, margin: "auto" }}>
        {posts.map((p, i) => (
          <div className="bc rv" key={p.title} style={{ transitionDelay: `${i * 0.12}s` }}>
            <div className="date">{p.day}<br /><small>JUNE</small></div>
            <div className="ph"><img src={p.src} alt="" loading="lazy" /></div>
            <div className="t2">{p.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
