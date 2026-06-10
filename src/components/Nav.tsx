import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useShop } from "@/context/ShopContext";
import logoWhite from "@/assets/logo-white.png";
import { openWhatsApp } from "@/lib/whatsapp";

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { count, openCart, lastAddedAt } = useCart();
  const { openShop } = useShop();

  const handleContactWhatsApp = () => {
    const message = `Hola HIGH. Quisiera obtener mas informacion sobre sus productos.`;
    openWhatsApp(message);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 64, zIndex: 1000,
        background: scrolled ? "rgba(10,10,10,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px)" : "none",
        transition: "background 300ms ease, backdrop-filter 300ms ease",
      }}
      className="flex items-center justify-between px-6 md:px-10"
    >
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="HIGH."
        style={{ background: "none", border: 0, padding: 0, display: "flex", alignItems: "center" }}
      >
        <img src={logoWhite} alt="HIGH." loading="eager" onError={(e) => { e.currentTarget.style.display = 'none'; }} style={{ height: 36, width: "auto" }} />
      </button>

      <div className="flex items-center gap-4 md:gap-8">
        <button onClick={() => openShop()} className="hidden md:inline-block nav-link">Tienda</button>
        <button onClick={() => scrollTo("community")} className="hidden md:inline-block nav-link">Comunidad</button>
        <button
          onClick={handleContactWhatsApp}
          className="hi-nav-contact hidden md:inline-flex"
        >
          Contacto ↗
        </button>
        <button onClick={openCart} aria-label="Abrir carrito" className="relative p-2" style={{ background: "none", border: 0, minHeight: 44, minWidth: 44 }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--white)" }}>
            <path d="M5 7h14l-1.5 11a2 2 0 0 1-2 1.7H8.5a2 2 0 0 1-2-1.7L5 7z" />
            <path d="M9 7V5a3 3 0 0 1 6 0v2" />
          </svg>
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={lastAddedAt}
                initial={{ scale: 1 }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{
                  position: "absolute", top: 0, right: 0,
                  background: "var(--green)", color: "var(--black)",
                  fontSize: 10, fontWeight: 700,
                  borderRadius: 9999, minWidth: 16, height: 16,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  padding: "0 4px",
                }}
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <style>{`
        .nav-link {
          background: none; border: 0; padding: 0;
          color: #888880;
          font-family: 'Inter Tight', sans-serif;
          font-size: 13px;
          letter-spacing: 0.08em; text-transform: uppercase;
          font-weight: 500;
          transition: color 200ms ease;
        }
        .nav-link:hover { color: #f5f5f0; }
        .hi-nav-contact {
          align-items: center; justify-content: center;
          border: 1px solid rgba(204,255,102,0.4);
          background: transparent;
          color: #CCFF66;
          padding: 10px 18px;
          font-family: 'Inter Tight', sans-serif;
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 500;
          transition: border-color 200ms ease, background 200ms ease;
        }
        .hi-nav-contact:hover { border-color: #CCFF66; }
      `}</style>
    </nav>
  );
}