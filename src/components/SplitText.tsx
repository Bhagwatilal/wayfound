/** Letter-by-letter entrance animation (uses .ch from index.css). */
export default function SplitText({ text, base = 0 }: { text: string; base?: number }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className="ch" style={{ animationDelay: `${base + i * 0.06}s` }}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </>
  );
}
