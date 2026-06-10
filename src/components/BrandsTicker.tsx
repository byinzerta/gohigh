const BRANDS = ["DRAGBAR", "LIFE POD", "OXBAR MINI", "HIGH. PERÚ", "PREMIUM VAPES"];

export function BrandsTicker() {
  const row = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];
  return (
    <section style={{ background: "#0f0f0f", borderTop: "1px solid #1a1a1a", borderBottom: "1px solid #1a1a1a", paddingTop: 16 }}>
      <div
        style={{
          color: "#CCFF66",
          fontSize: 11,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          fontFamily: "'Inter Tight', sans-serif",
          fontWeight: 500,
          textAlign: "center",
          width: "100%",
          marginBottom: 8,
        }}
      >
        Marcas que confían en nosotros
      </div>
      <div
        style={{
          height: 56,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          position: "relative",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
          maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)",
        }}
      >
        <div className="hi-ticker" style={{ display: "flex", gap: 0, alignItems: "center", height: "100%" }}>
          {[...row, ...row].map((b, i) => (
            <span
              key={i}
              style={{
                color: "#888880",
                fontSize: 13,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "0 28px",
                whiteSpace: "nowrap",
              }}
            >
              {b} <span style={{ color: "#333", marginLeft: 28 }}>·</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`
        .hi-ticker { animation: hi-ticker-scroll 60s linear infinite; will-change: transform; }
        @keyframes hi-ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}