import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ITEMS = [
  { q: "¿Hacen envíos a todo el Perú?", a: "Sí. Coordinamos el envío por WhatsApp según tu ciudad. En Piura entregamos el mismo día." },
  { q: "¿Cómo hago mi pedido?", a: "Agrega los productos al carrito, presiona 'Pedir por WhatsApp' y te enviamos el mensaje listo. En menos de 60 segundos." },
  { q: "¿Puedo comprar por mayor?", a: "Sí, manejamos precios especiales para distribuidores. Escríbenos por WhatsApp." },
  { q: "¿Son productos originales?", a: "100%. Solo trabajamos con DRAGBAR, Life Pod y OXBAR MINI verificados. Sin imitaciones." },
  { q: "¿Las esencias Life Pod son compatibles con cualquier batería?", a: "Las esencias Eco y Eco II son compatibles con la batería Life Pod Eco II que vendemos. The One es un dispositivo completo independiente." },
  { q: "¿Aceptan Yape o Plin?", a: "Sí. Yape, Plin, transferencia bancaria y efectivo en entregas locales." },
  { q: "¿Qué pasa si mi producto llega dañado?", a: "Coordinamos el cambio inmediatamente por WhatsApp. Tu satisfacción es nuestra prioridad." },
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" style={{ background: "var(--black)", padding: "100px 24px" }}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div className="label-mini">Preguntas frecuentes</div>
        <h2 style={{
          fontSize: "clamp(40px, 8vw, 64px)",
          fontWeight: 800,
          color: "#f5f5f0",
          letterSpacing: "-0.03em",
          lineHeight: 1,
          margin: "12px 0 48px",
        }}>
          Todo lo que necesitas saber.
        </h2>

        <div>
          {ITEMS.map((it, i) => {
            const open = openIdx === i;
            return (
              <div key={i} className="hi-faq-item" style={{ borderBottom: "1px solid #1a1a1a" }}>
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  style={{
                    width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "24px 16px", background: "none", border: 0, cursor: "pointer",
                    color: open ? "#CCFF66" : "#f5f5f0",
                    fontFamily: "'Unbounded', sans-serif",
                    fontSize: 17, fontWeight: 600, textAlign: "left", minHeight: 44,
                    transition: "color 200ms ease",
                  }}
                >
                  <span>{it.q}</span>
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    style={{ display: "inline-flex", flexShrink: 0, marginLeft: 16 }}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#CCFF66" strokeWidth="1.5" strokeLinecap="round">
                      <line x1="10" y1="3" x2="10" y2="17" />
                      <line x1="3" y1="10" x2="17" y2="10" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      style={{ overflow: "hidden" }}
                    >
                      <div style={{ color: "#888880", fontFamily: "'Inter Tight', sans-serif", fontSize: 15, lineHeight: 1.7, padding: "0 16px 24px" }}>
                        {it.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        .hi-faq-item:hover > button { background: rgba(255,255,255,0.02); }
      `}</style>
    </section>
  );
}