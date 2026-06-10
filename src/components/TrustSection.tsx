const CARDS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
    title: "Pago seguro",
    desc: "Yape, Plin, transferencia o efectivo. Tú eliges.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="16.5" y1="9.4" x2="7.5" y2="4.21" />
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: "Envío coordinado",
    desc: "Coordinamos la entrega por WhatsApp. Mismo día en Piura.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    title: "Productos originales",
    desc: "100% verificados. DRAGBAR, Life Pod y OXBAR sin imitaciones.",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
    title: "Cambios sin drama",
    desc: "¿Producto dañado? Lo resolvemos por WhatsApp de inmediato.",
  },
];

export function TrustSection() {
  return (
    <section style={{
      background: "#0f0f0f",
      borderTop: "1px solid #1a1a1a",
      borderBottom: "1px solid #1a1a1a",
      padding: "80px 24px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="label-mini" style={{ marginBottom: 48, textAlign: "center" }}>Compra segura</div>
        <div className="hi-trust-row">
          {CARDS.map((c) => (
            <div key={c.title} className="hi-trust-item" style={{ textAlign: "center" }}>
              <div style={{ color: "#CCFF66", marginBottom: 16, display: "flex", justifyContent: "center" }}>{c.icon}</div>
              <div style={{ color: "var(--white)", fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{c.title}</div>
              <div style={{ color: "#888880", fontFamily: "'Inter Tight', sans-serif", fontSize: 13, lineHeight: 1.6 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .hi-trust-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 32px;
        }
        @media (max-width: 768px) {
          .hi-trust-row { grid-template-columns: repeat(2, 1fr); row-gap: 40px; }
        }
      `}</style>
    </section>
  );
}
