import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/CartContext";
import { ShopProvider } from "@/context/ShopContext";
import { AgeGate } from "@/components/AgeGate";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { BrandsTicker } from "@/components/BrandsTicker";
import { ShopPreview } from "@/components/ShopPreview";
import { ShopOverlay } from "@/components/ShopOverlay";
import { Community } from "@/components/Community";
import { TrustSection } from "@/components/TrustSection";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HIGH. — Vapes Premium en Perú" },
      { name: "description", content: "HIGH. — Vapes premium en Perú. DRAGBAR, Life Pod, OXBAR MINI. Solo para mayores de 18 años." },
      { name: "theme-color", content: "#0a0a0a" },
      { property: "og:title", content: "HIGH. — Not just high. Higher." },
      { property: "og:description", content: "Vapes premium en Perú." },
    ],
  }),
  component: Index,
});

function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Index() {
  return (
    <CartProvider>
      <ShopProvider>
        <AgeGate />
        
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hi-snap-main"
          style={{ background: "var(--black)", minHeight: "100vh" }}
        >
          <Nav />
          <div className="hi-snap"><Hero /></div>
          <div className="hi-snap"><Reveal><Manifesto /></Reveal></div>
          <div className="hi-snap">
            <BrandsTicker />
            <Reveal><ShopPreview /></Reveal>
          </div>
          <div className="hi-snap"><Reveal><Community /></Reveal></div>
          <div className="hi-snap"><Reveal><TrustSection /></Reveal></div>
          <div className="hi-snap"><Reveal><FAQ /></Reveal></div>
          <div className="hi-snap-footer"><Footer /></div>
        </motion.main>
        <ShopOverlay />
        <CartDrawer />
      </ShopProvider>
      <Toaster
        position="bottom-left"
        toastOptions={{
          style: {
            background: "#0f0f0f",
            color: "#f5f5f0",
            border: "1px solid #1a1a1a",
            borderLeft: "3px solid #CCFF66",
            borderRadius: 0,
            fontFamily: "Inter Tight, sans-serif",
          },
        }}
      />
    </CartProvider>
  );
}
