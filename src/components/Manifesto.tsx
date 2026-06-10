import { motion } from "framer-motion";

type Line =
  | { kind: "text"; text: string; size: number; mobile: number; weight: number; color: string; italic?: boolean; highlight?: string }
  | { kind: "gap"; h: number };

const lines: Line[] = [
  { kind: "text", text: "No es solo un estado.", size: 56, mobile: 28, weight: 300, color: "#f5f5f0" },
  { kind: "text", text: "Es un momento suspendido.", size: 56, mobile: 28, weight: 300, color: "#f5f5f0" },
  { kind: "gap", h: 32 },
  { kind: "text", text: "HIGH nace ahí.", size: 72, mobile: 36, weight: 800, color: "#f5f5f0", highlight: "HIGH" },
  { kind: "gap", h: 48 },
];

export function Manifesto() {
  return (
    <section
      id="manifesto"
      style={{
        minHeight: "auto",
        background: "var(--black)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(204,255,102,0.04) 0%, transparent 70%)",
        }}
      />
      <div style={{ maxWidth: 800, width: "100%", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        {lines.map((l, i) => {
          if (l.kind === "gap") return <div key={i} style={{ height: `clamp(${l.h / 2}px, 4vw, ${l.h}px)` }} />;
          const renderText = () => {
            if (!l.highlight) return l.text;
            const parts = l.text.split(new RegExp(`(${l.highlight})`));
            return parts.map((p, idx) =>
              p === l.highlight ? (
                <span key={idx} style={{ color: "#CCFF66" }}>{p}</span>
              ) : (
                <span key={idx}>{p}</span>
              )
            );
          };
          return (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.8, delay: (i % 4) * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{
                fontSize: `clamp(${l.mobile}px, ${l.size / 16}vw, ${l.size}px)`,
                fontWeight: l.weight,
                color: l.color,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                fontStyle: l.italic ? "italic" : "normal",
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              {renderText()}
            </motion.p>
          );
        })}
      </div>
    </section>
  );
}