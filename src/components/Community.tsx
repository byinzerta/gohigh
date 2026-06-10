import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IMAGES = [
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780432198/hf_20260425_031256_fb3779fc-43c8-4cd6-bf22-3301e1c26b94_1_daccet.png",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780432198/hf_20260425_042445_e6c974c4-60a1-469d-a510-2e488016a143_q6hcvu.png",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780432197/hf_20260425_032421_1f0b9c96-914a-41c1-bd4e-5a584e056641_y8yo4h.png",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780432196/hf_20260425_030613_87725a06-91d4-4b19-a159-d39859ec6623_m9u4n2.png",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780431943/OXBAR_MINI_1_hikjaa.jpg",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780431943/LIFE_POD_1_n5e9k5.jpg",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780431943/high_8jpg_quvtwp.jpg",
  "https://res.cloudinary.com/dqzznsgs7/image/upload/v1780431944/SORTEO_1_r46enx.jpg",
];

export function Community() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i === null ? null : (i + 1) % IMAGES.length));
      if (e.key === "ArrowLeft") setOpenIdx((i) => (i === null ? null : (i - 1 + IMAGES.length) % IMAGES.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIdx]);

  return (
    <section id="community" style={{ background: "var(--black)", padding: "120px 0 0" }}>
      <div style={{ padding: "0 24px", maxWidth: 1400, margin: "0 auto 48px" }}>
        <div style={{ color: "#CCFF66", fontFamily: "'Inter Tight', sans-serif", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500 }}>
          Comunidad HIGH.
        </div>
        <h2
          style={{
            fontFamily: "'Unbounded', sans-serif",
            fontSize: "clamp(48px, 9vw, 80px)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 0.95,
            color: "var(--white)",
            margin: "12px 0 16px",
          }}
        >
          El momento.
        </h2>
        <p style={{ color: "#888880", fontFamily: "'Inter Tight', sans-serif", fontSize: 18, margin: 0, lineHeight: 1.5 }}>
          Imágenes que capturan el estado HIGH.
        </p>
      </div>

      <div className="hi-gallery">
        {IMAGES.map((src, i) => (
          <button
            key={i}
            onClick={() => setOpenIdx(i)}
            className="hi-gallery-item"
            aria-label={`Abrir imagen ${i + 1}`}
          >
            <img src={src} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <div className="hi-gallery-overlay">
              <span>+</span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {openIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9998,
              background: "rgba(0,0,0,0.95)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "5vh 5vw",
            }}
            onClick={() => setOpenIdx(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setOpenIdx((openIdx - 1 + IMAGES.length) % IMAGES.length); }}
              aria-label="Anterior"
              style={lightboxArrow("left")}
            >‹</button>
            <motion.img
              key={openIdx}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              src={IMAGES[openIdx]}
              alt=""
              loading="lazy"
              style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
              onClick={(e) => e.stopPropagation()}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <button
              onClick={(e) => { e.stopPropagation(); setOpenIdx((openIdx + 1) % IMAGES.length); }}
              aria-label="Siguiente"
              style={lightboxArrow("right")}
            >›</button>
            <button
              onClick={() => setOpenIdx(null)}
              aria-label="Cerrar"
              style={{
                position: "absolute", top: 24, right: 24,
                background: "none", border: 0, color: "var(--green)", fontSize: 28, cursor: "pointer",
              }}
            >✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .hi-gallery {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 4px;
          width: 100%;
          padding: 0 4px;
        }
        @media (min-width: 900px) {
          .hi-gallery { grid-template-columns: repeat(4, 1fr); }
        }
        .hi-gallery-item {
          position: relative;
          padding: 0; margin: 0; border: 0; background: #0a0a0a;
          overflow: hidden;
          cursor: pointer;
          display: block;
          width: 100%;
          aspect-ratio: 3 / 4;
        }
        .hi-gallery-item img {
          width: 100%; height: 100%; display: block;
          object-fit: cover;
          transition: transform 600ms cubic-bezier(.25,.46,.45,.94), filter 400ms ease;
          filter: grayscale(0.2) brightness(0.9);
        }
        .hi-gallery-item:hover img { transform: scale(1.06); filter: grayscale(0) brightness(1); }
        .hi-gallery-overlay {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          opacity: 0;
          background: rgba(10,10,10,0.3);
          transition: opacity 300ms ease;
        }
        .hi-gallery-overlay span {
          color: var(--green); font-size: 56px; font-weight: 300; line-height: 1;
        }
        .hi-gallery-item:hover .hi-gallery-overlay { opacity: 1; }
      `}</style>
    </section>
  );
}

function lightboxArrow(side: "left" | "right"): React.CSSProperties {
  return {
    position: "absolute",
    top: "50%",
    [side]: 24,
    transform: "translateY(-50%)",
    background: "none",
    border: 0,
    color: "var(--green)",
    fontSize: 56,
    cursor: "pointer",
    lineHeight: 1,
    padding: 12,
  } as React.CSSProperties;
}