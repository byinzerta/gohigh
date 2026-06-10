import logoGreen from "@/assets/logo-green.png";
import { Link } from "@tanstack/react-router";
import { openWhatsApp } from "@/lib/whatsapp";

export function Footer() {
  const handleFooterWhatsApp = () => {
    const message = `Hola HIGH. Me gustaria hacer un pedido.`;
    openWhatsApp(message);
  };

  return (
    <footer style={{ background: "var(--black)", padding: "100px 24px 32px", borderTop: "1px solid #1a1a1a" }}>
      <div style={{ maxWidth: 1400, margin: "0 auto" }}>
        <div style={{ textAlign: "center" }}>
          <img src={logoGreen} alt="HIGH." loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} style={{ height: 120, width: "auto", display: "inline-block", maxWidth: "80vw", objectFit: "contain" }} />
          <div style={{ color: "#888880", fontSize: 16, marginTop: 12 }}>
            Not just high. Higher.
          </div>
        </div>

        <div style={{ height: 1, background: "#1a1a1a", margin: "64px 0 48px" }} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 40,
            marginBottom: 64,
          }}
        >
          <div>
            <div style={colLabel}>Contacto</div>
            <button onClick={handleFooterWhatsApp} className="hi-foot-link" style={{ ...footLink, background: "none", border: 0, padding: 0, textAlign: "left", cursor: "pointer" }}>
              WhatsApp ↗
            </button>
            <a href="https://www.instagram.com/gohigh.pe?igsh=MXkybTBjYmMxcmFhbw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hi-foot-link" style={footLink}>
              Instagram ↗
            </a>
          </div>
          <div>
            <div style={colLabel}>Síguenos</div>
            <a href="https://www.instagram.com/gohigh.pe?igsh=MXkybTBjYmMxcmFhbw%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="hi-foot-link" style={footLink}>
              Instagram ↗
            </a>
            <a href="https://www.facebook.com/share/192y7NW9wT/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hi-foot-link" style={footLink}>
              Facebook ↗
            </a>
          </div>
          <div>
            <div style={colLabel}>Legal</div>
            <div style={legalLine}>Solo para mayores de +18 años</div>
            <div style={legalLine}>La nicotina crea dependencia</div>
            <div style={legalLine}>Venta exclusiva en Perú</div>
          </div>
          <div>
            <div style={colLabel}>Información</div>
            <Link to="/terminos" style={footLink} className="hi-foot-link">Términos y Condiciones</Link>
            <Link to="/devoluciones" style={footLink} className="hi-foot-link">Política de Devoluciones</Link>
            <Link to="/quienes-somos" style={footLink} className="hi-foot-link">Quiénes Somos</Link>
            <Link to="/libro-reclamaciones" style={footLink} className="hi-foot-link">Libro de Reclamaciones</Link>
          </div>
        </div>

        <div style={{ height: 1, background: "#1a1a1a", marginBottom: 24 }} />

        <div className="hi-foot-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap", color: "#333", fontSize: 11 }}>
          <div>© 2025 HIGH. Todos los derechos reservados.</div>
          <div>Producto para adultos +18 · Contiene nicotina · Venta exclusiva en Perú</div>
        </div>
        <style>{`.hi-foot-link { transition: color 200ms ease; } .hi-foot-link:hover { color: #f5f5f0 !important; }`}</style>
      </div>
    </footer>
  );
}

const colLabel: React.CSSProperties = {
  color: "#CCFF66",
  fontFamily: "'Inter Tight', sans-serif",
  fontSize: 11,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  fontWeight: 500,
  marginBottom: 24,
};

const footLink: React.CSSProperties = {
  display: "block",
  color: "#888880",
  fontFamily: "'Inter Tight', sans-serif",
  fontSize: 14,
  marginBottom: 10,
  textDecoration: "none",
  transition: "color 200ms ease",
};

const legalLine: React.CSSProperties = {
  color: "#444",
  fontSize: 12,
  marginBottom: 8,
  lineHeight: 1.5,
};