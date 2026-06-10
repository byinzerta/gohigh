import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KEY = "high_age_verified";

export function AgeGate() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      if (localStorage.getItem(KEY) !== "true") setOpen(true);
    } catch { setOpen(true); }
  }, []);

  const accept = () => {
    try { localStorage.setItem(KEY, "true"); } catch {}
    setOpen(false);
  };
  const decline = () => { window.location.href = "https://www.google.com"; };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ position: "fixed", inset: 0, zIndex: 9999, background: "var(--black)" }}
          className="flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col items-center text-center"
          >
            <div style={{ color: "var(--green)" }} className="text-2xl font-extrabold tracking-tight">HIGH.</div>
            <div style={{ width: 60, height: 1, background: "var(--green)" }} className="my-8" />
            <div style={{ color: "var(--green)", fontSize: "clamp(80px, 18vw, 120px)", fontWeight: 700, lineHeight: 1 }}>
              18+
            </div>
            <div style={{ color: "var(--gray-light)" }} className="mt-6 text-sm">
              Este sitio contiene nicotina.
              <br />
              Solo para mayores de 18 años.
            </div>
            <div className="mt-10 flex flex-col gap-3" style={{ width: 280 }}>
              <button className="btn-solid" style={{ width: "100%", height: 52 }} onClick={accept}>
                Soy mayor de edad →
              </button>
              <button className="btn-ghost" style={{ width: "100%", height: 52 }} onClick={decline}>
                Salir
              </button>
            </div>
            <p style={{ color: "#444", fontSize: 11, maxWidth: 300 }} className="mt-10 text-center leading-relaxed">
              Al ingresar confirmas ser mayor de edad y aceptas el uso de este sitio. El consumo de nicotina crea dependencia.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}