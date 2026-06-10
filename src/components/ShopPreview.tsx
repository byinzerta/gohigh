import { motion } from "framer-motion";
import { useShop } from "@/context/ShopContext";
import { CATEGORY_CARDS } from "@/components/shop/data";

export function ShopPreview() {
  const { openShop } = useShop();
  return (
    <section id="shop" style={{ background: "var(--black)", padding: "120px 24px" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div className="label-mini">Catálogo</div>
        <h2
          style={{
            fontSize: "clamp(48px, 9vw, 96px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            color: "var(--white)",
            margin: "12px 0 48px",
          }}
        >
          La colección.
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 24,
          }}
        >
          {CATEGORY_CARDS.map((c, i) => (
            <motion.button
              key={c.tab}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              onClick={() => openShop(c.tab)}
              style={{
                position: "relative",
                minHeight: "70vh",
                overflow: "hidden",
                background: "#0f0f0f",
                border: "1px solid #1a1a1a",
                padding: 0,
                cursor: "pointer",
                textAlign: "left",
                display: "block",
                width: "100%",
              }}
              className="hi-cat-card"
            >
              <img
                className="hi-cat-img"
                src={c.image}
                alt={c.title}
                loading="lazy"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                style={{
                  position: "absolute", inset: 0, width: "100%", height: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.55) grayscale(0.2)",
                  transition: "transform 500ms ease, filter 500ms ease",
                }}
              />
              <div
                className="hi-cat-overlay"
                style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, rgba(10,10,10,0.1) 0%, rgba(10,10,10,0.85) 100%)",
                  transition: "background 500ms ease",
                }}
              />
              <div style={{
                position: "absolute", inset: 0, padding: 28,
                display: "flex", flexDirection: "column", justifyContent: "flex-end",
              }}>
                <div className="hi-cat-bar" style={{ width: 0, height: 2, background: "#CCFF66", marginBottom: 16, transition: "width 500ms ease" }} />
                <div style={{ color: "var(--white)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 16, fontFamily: "'Unbounded', sans-serif" }}>
                  {c.title}
                </div>
                <div className="hi-cat-cta" style={{ color: "#CCFF66", fontSize: 13, letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 600, fontFamily: "'Inter Tight', sans-serif", transition: "transform 500ms ease" }}>
                  Ver productos →
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <style>{`
        .hi-cat-card:hover .hi-cat-img { transform: scale(1.05); filter: brightness(1) grayscale(0); }
        .hi-cat-card:hover .hi-cat-overlay { background: rgba(0,0,0,0.65); }
        .hi-cat-card:hover .hi-cat-cta { transform: translateY(-8px); }
        .hi-cat-card:hover .hi-cat-bar { width: 40px; }
      `}</style>
    </section>
  );
}