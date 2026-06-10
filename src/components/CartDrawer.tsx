import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { openWhatsApp } from "@/lib/whatsapp";

export function CartDrawer() {
  const { isOpen, closeCart, items, updateQty, removeItem, subtotal } = useCart();

  const fmt = (n: number) => n.toFixed(2);

  const handleCartWhatsApp = (cartItems: typeof items) => {
    const lines = cartItems.map(item => 
      `• ${item.product}${item.flavor ? ' — ' + item.flavor : ''} x${item.qty} = S/. ${(item.price * item.qty).toFixed(2)}`
    );
    const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const message = `Hola HIGH. Quiero hacer este pedido:\n\n${lines.join('\n')}\n\nTotal: S/. ${total.toFixed(2)}\n\n¿Me confirman disponibilidad y coordina el envio?`;
    openWhatsApp(message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1500 }}
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: "fixed", top: 0, right: 0, bottom: 0,
              width: "min(400px, 100vw)",
              background: "#0f0f0f",
              borderLeft: "1px solid #1a1a1a",
              zIndex: 1600,
              display: "flex", flexDirection: "column",
            }}
          >
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: 24, borderBottom: "1px solid #1a1a1a",
            }}>
              <div style={{ color: "var(--green)", fontSize: 12, fontWeight: 600, letterSpacing: "0.18em" }}>
                TU CARRITO
              </div>
              <button onClick={closeCart} aria-label="Cerrar carrito" style={{ background: "none", border: 0, color: "var(--green)", fontSize: 24, minHeight: 44, minWidth: 44 }}>✕</button>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
              {items.length === 0 ? (
                <div style={{ color: "#444", textAlign: "center", padding: "60px 0", fontSize: 14 }}>
                  Tu carrito está vacío.
                </div>
              ) : (
                items.map((it) => (
                  <div key={it.id} style={{
                    display: "flex", justifyContent: "space-between", gap: 12,
                    padding: "16px 0", borderBottom: "1px solid #141414", alignItems: "flex-start",
                  }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: "var(--white)", fontWeight: 700, fontSize: 14 }}>{it.product}</div>
                      {it.flavor && <div style={{ color: "#888880", fontSize: 12, marginTop: 2 }}>{it.flavor}</div>}
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 10 }}>
                        <button onClick={() => updateQty(it.id, it.qty - 1)} style={qtyBtn} aria-label="Disminuir">−</button>
                        <span style={{ color: "var(--white)", fontSize: 13, minWidth: 20, textAlign: "center" }}>{it.qty}</span>
                        <button onClick={() => updateQty(it.id, it.qty + 1)} style={qtyBtn} aria-label="Aumentar">+</button>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
                      <div style={{ color: "var(--green)", fontWeight: 700, fontSize: 14 }}>S/. {fmt(it.price * it.qty)}</div>
                      <button onClick={() => removeItem(it.id)} aria-label="Eliminar" style={{
                        background: "none", border: 0, color: "#444", fontSize: 18, cursor: "pointer", lineHeight: 1,
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "#ff4444")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "#444")}
                      >✕</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={{ padding: 24, borderTop: "1px solid #1a1a1a" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ color: "#888880", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase" }}>Subtotal</span>
                <span style={{ color: "var(--green)", fontSize: 20, fontWeight: 700 }}>S/. {fmt(subtotal)}</span>
              </div>
              <div style={{ color: "#444", fontSize: 11, marginBottom: 16 }}>Pedidos coordinados por WhatsApp.</div>
              <button
                className="btn-solid"
                style={{ width: "100%", height: 54 }}
                onClick={() => handleCartWhatsApp(items)}
                disabled={items.length === 0}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  Pedir por WhatsApp
                </span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

const qtyBtn: React.CSSProperties = {
  background: "transparent", border: "1px solid #2a2a2a",
  width: 26, height: 26, color: "var(--white)",
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  cursor: "pointer", fontSize: 14,
};