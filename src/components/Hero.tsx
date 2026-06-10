import { motion } from "framer-motion";
import { useShop } from "@/context/ShopContext";

const ease = [0.25, 0.46, 0.45, 0.94] as const;

export function Hero() {
  const { openShop } = useShop();
  return (
    <section style={{ height: "100vh", width: "100%", overflow: "hidden", position: "relative" }}>
      <video
        autoPlay muted loop playsInline preload="none"
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", zIndex: 0, background: "#0a0a0a",
        }}
      >
        <source src="https://res.cloudinary.com/dqzznsgs7/video/upload/q_auto,f_auto/VIDEO_MARCA_HIGH_cvudso.mp4" type="video/mp4" />
      </video>

      {/* Dark mood overlay */}
      <div
        style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: "rgba(10,10,10,0.50)",
        }}
      />

      {/* Film grain overlay */}
      <svg
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          zIndex: 2, opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none",
        }}
      >
        <defs>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* Single CTA button */}
      <div className="absolute z-10 bottom-8 left-6 md:bottom-12 md:left-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease }}
        >
          <button className="btn-ghost" onClick={() => openShop()} style={{ minHeight: 48 }}>
            Ver colección →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
