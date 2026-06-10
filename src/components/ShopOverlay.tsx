import { useMemo, useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { useCart } from "@/context/CartContext";
import { useShop, type ShopTab } from "@/context/ShopContext";
import { openWhatsApp } from "@/lib/whatsapp";
import {
  DRAGBAR_FLAVORS,
  OXBAR_FLAVORS,
  ESENCIAS_FLAVORS,
  LIFEPOD_THEONE_IMG,
  LIFEPOD_BATTERY_IMG,
  LIFEPOD_ESENCIAS_IMG,
} from "@/components/shop/data";

const TABS: ShopTab[] = ["DRAGBAR", "LIFE POD", "OXBAR MINI"];

export function ShopOverlay() {
  const { isOpen, closeShop, activeTab, setActiveTab } = useShop();
  const { openCart, count, lastAddedAt } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeShop(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeShop]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: "fixed", inset: 0, zIndex: 1400,
            background: "#0a0a0a", overflowY: "auto",
          }}
        >
          {/* Top bar */}
          <div style={{
            position: "sticky", top: 0, zIndex: 10,
            background: "#0a0a0a",
            borderBottom: "1px solid #1a1a1a",
            height: 60, display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 20px",
          }}>
            <button onClick={closeShop} style={{
              background: "none", border: 0, color: "var(--white)", fontSize: 14,
              fontWeight: 600, letterSpacing: "0.08em", cursor: "pointer", minHeight: 44,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              ← Volver
            </button>
            <button onClick={openCart} aria-label="Abrir carrito" style={{
              background: "none", border: 0, color: "var(--white)", position: "relative",
              padding: 10, cursor: "pointer", minHeight: 44, minWidth: 44,
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 7h14l-1.5 11a2 2 0 0 1-2 1.7H8.5a2 2 0 0 1-2-1.7L5 7z" />
                <path d="M9 7V5a3 3 0 0 1 6 0v2" />
              </svg>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={lastAddedAt}
                    initial={{ scale: 1 }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 0.4 }}
                    style={{
                      position: "absolute", top: 4, right: 4,
                      background: "var(--green)", color: "var(--black)",
                      fontSize: 10, fontWeight: 700, borderRadius: 9999,
                      minWidth: 16, height: 16, display: "flex",
                      alignItems: "center", justifyContent: "center", padding: "0 4px",
                    }}>
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Tab bar */}
          <div style={{
            position: "sticky", top: 60, zIndex: 9,
            background: "#0a0a0a",
            borderBottom: "1px solid #1a1a1a",
            padding: "16px 20px",
            display: "flex", justifyContent: "center",
            overflowX: "auto",
          }}>
            <div style={{ display: "inline-flex", gap: 8, flexWrap: "nowrap" }}>
              {TABS.map((t) => {
                const active = activeTab === t;
                return (
                  <button
                    key={t}
                    onClick={() => setActiveTab(t)}
                    style={{
                      padding: "10px 18px",
                      borderRadius: 9999,
                      border: active ? "1px solid var(--green)" : "1px solid #2a2a2a",
                      background: active ? "var(--green)" : "transparent",
                      color: active ? "var(--black)" : "#888880",
                      fontSize: 12, fontWeight: 700, letterSpacing: "0.14em",
                      textTransform: "uppercase", cursor: "pointer", whiteSpace: "nowrap",
                      minHeight: 44, transition: "all 200ms ease",
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Headline */}
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px 0" }}>
            <h1 style={{
              fontSize: "clamp(40px, 8vw, 80px)",
              fontWeight: 800, color: "#f5f5f0",
              letterSpacing: "-0.03em", lineHeight: 1, margin: 0,
            }}>
              LA COLECCIÓN.
            </h1>
          </div>

          {/* Tab content */}
          <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px 120px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === "DRAGBAR" && <DragbarPanel />}
                {activeTab === "LIFE POD" && <LifePodPanel />}
                {activeTab === "OXBAR MINI" && <OxbarPanel />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─────────── Shared product layout ─────────── */

function ProductRow({
  brand, name, price, specs, tag, image, children, descSection,
}: {
  brand: string; name: string; price: string; specs: string[];
  tag?: string; image: string; children: React.ReactNode;
  descSection?: { title: string; body: string };
}) {
  const [descOpen, setDescOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  return (
    <div className="hi-prow">
      <div className="hi-prow-grid">
        <div
          onClick={() => setZoomed(true)}
          style={{ position: "relative", aspectRatio: "1/1", background: "#111", overflow: "hidden", cursor: "zoom-in" }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={image}
              src={image}
              alt={name}
              loading="lazy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
            />
          </AnimatePresence>
          {tag && (
            <div style={{
              position: "absolute", top: 16, left: 16,
              background: "var(--green)", color: "var(--black)",
              fontSize: 10, fontWeight: 700, letterSpacing: "0.1em",
              padding: "4px 10px", borderRadius: 9999,
            }}>
              {tag}
            </div>
          )}
        </div>
        {zoomed && (
          <div
            onClick={() => setZoomed(false)}
            style={{
              position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)",
              zIndex: 10000, display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "zoom-out", padding: 24,
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setZoomed(false); }}
              aria-label="Cerrar"
              style={{
                position: "absolute", top: 20, right: 20, width: 44, height: 44,
                borderRadius: 9999, background: "rgba(255,255,255,0.1)", color: "#fff",
                border: "none", fontSize: 22, cursor: "pointer", lineHeight: 1,
              }}
            >×</button>
            <img
              src={image}
              alt={name}
              loading="lazy"
              style={{ maxWidth: "95vw", maxHeight: "95vh", objectFit: "contain" }}
              onClick={(e) => e.stopPropagation()}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
        )}
        <div className="hi-prow-info">
          <div style={{ color: "var(--green)", fontSize: 11, letterSpacing: "0.18em", fontWeight: 500, textTransform: "uppercase" }}>
            {brand}
          </div>
          <div style={{
            color: "#f5f5f0", fontSize: 36, fontWeight: 800,
            letterSpacing: "-0.02em", lineHeight: 1.05, margin: "8px 0 14px",
          }}>
            {name}
          </div>
          <div style={{ color: "var(--green)", fontSize: 28, fontWeight: 800, marginBottom: 18 }}>
            {price}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
            {specs.map((s) => (
              <span key={s} style={{
                background: "#1a1a1a", color: "#888880", fontSize: 11,
                borderRadius: 9999, padding: "4px 12px",
              }}>{s}</span>
            ))}
          </div>
          <div style={{ height: 1, background: "#1a1a1a", marginBottom: 24 }} />
          {children}
          <div style={{ height: 1, background: "#1a1a1a", margin: "24px 0" }} />
          <TrustMicroRow />
        </div>
      </div>

      {descSection && (
        <div style={{ borderTop: "1px solid #1a1a1a", marginTop: 32 }}>
          <button
            onClick={() => setDescOpen((o) => !o)}
            style={{
              width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "20px 0", background: "none", border: 0, cursor: "pointer",
              color: "#f5f5f0", fontSize: 15, fontWeight: 700, textAlign: "left",
            }}
          >
            <span>{descSection.title}</span>
            <motion.span animate={{ rotate: descOpen ? 45 : 0 }} style={{ color: "var(--green)", fontSize: 22 }}>+</motion.span>
          </button>
          <AnimatePresence initial={false}>
            {descOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }} style={{ overflow: "hidden" }}
              >
                <div style={{ color: "#888880", fontSize: 14, lineHeight: 1.6, paddingBottom: 20 }}>
                  {descSection.body}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <PaymentRow />

      <style>{`
        .hi-prow { padding: 24px 0; }
        .hi-prow-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 0;
          background: #0f0f0f; border: 1px solid #1a1a1a;
        }
        .hi-prow-info { padding: 48px; display: flex; flex-direction: column; }
        @media (max-width: 900px) {
          .hi-prow-grid { grid-template-columns: 1fr; }
          .hi-prow-info { padding: 24px; }
        }
      `}</style>
    </div>
  );
}

function TrustMicroRow() {
  const items = ["Original", "Envío coordinado", "Pedido por WhatsApp"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, color: "#888880", fontSize: 11 }}>
      {items.map((i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#CCFF66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L20 7"/>
          </svg>
          {i}
        </span>
      ))}
    </div>
  );
}

function PaymentRow() {
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center",
      padding: "20px 0 8px", color: "#888880", fontSize: 12,
    }}>
      <span style={{ letterSpacing: "0.1em", textTransform: "uppercase", color: "#666" }}>Aceptamos:</span>
      {[
        { l: "Yape", c: "#742380" },
        { l: "Plin", c: "#00BFA5" },
        { l: "Transferencia", c: "#3b82f6" },
        { l: "Efectivo", c: "#CCFF66" },
      ].map((p) => (
        <span key={p.l} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: 9999, background: p.c, display: "inline-block" }} />
          {p.l}
        </span>
      ))}
    </div>
  );
}

/* ─────────── Reusable controls ─────────── */

function QtyControl({ qty, setQty }: { qty: number; setQty: (n: number) => void }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
      <span style={{ color: "#888880", fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", marginRight: 8 }}>Cantidad</span>
      <button onClick={() => setQty(Math.max(1, qty - 1))} style={qtyBtn} aria-label="−">−</button>
      <span style={{ color: "var(--white)", fontSize: 16, fontWeight: 700, minWidth: 24, textAlign: "center" }}>{qty}</span>
      <button onClick={() => setQty(qty + 1)} style={qtyBtn} aria-label="+">+</button>
    </div>
  );
}
const qtyBtn: React.CSSProperties = {
  background: "transparent", border: "1px solid #2a2a2a", borderRadius: 4,
  width: 36, height: 36, color: "var(--white)", cursor: "pointer", fontSize: 16,
};

function FlavorChip({ active, onClick, children }: { active: boolean; onClick?: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 14px", borderRadius: 9999, cursor: onClick ? "pointer" : "default",
        background: active ? "rgba(204,255,102,0.08)" : "transparent",
        border: `1px solid ${active ? "var(--green)" : "#2a2a2a"}`,
        color: active ? "var(--green)" : "#888880",
        fontSize: 11, fontWeight: 600, letterSpacing: "0.08em",
        transition: "all 200ms ease", minHeight: 36,
      }}
    >
      {children}
    </button>
  );
}

function AddBtn({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="btn-solid"
      style={{ width: "100%", height: 52, marginBottom: 18 }}
    >
      Agregar al carrito
    </button>
  );
}

function OrderNowBtn({
  productName, selectedFlavor, quantity, price, disabled,
}: {
  productName: string;
  selectedFlavor?: string | null;
  quantity: number;
  price: number;
  disabled?: boolean;
}) {
  const handleOrderNow = () => {
    const message = `Hola HIGH. Quiero pedir:\n\n${productName}${selectedFlavor ? ' - ' + selectedFlavor : ''} x${quantity} = S/. ${(price * quantity).toFixed(2)}\n\n¿Tienen disponibilidad?`;
    openWhatsApp(message);
  };

  return (
    <button
      onClick={handleOrderNow}
      disabled={disabled}
      className="btn-ghost"
      style={{ width: "100%", height: 52, marginBottom: 18 }}
    >
      Pedir ahora
    </button>
  );
}

/* ─────────── DRAGBAR ─────────── */

function DragbarPanel() {
  const { addItem } = useCart();
  const [flavorIdx, setFlavorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const f = DRAGBAR_FLAVORS[flavorIdx];

  const add = () => {
    addItem({ product: "DRAGBAR", flavor: f.name, price: 36, qty });
    toast("DRAGBAR", { description: f.name, duration: 2000 });
  };

  return (
    <ProductRow
      brand="DRAGBAR"
      name="DRAGBAR"
      price="S/. 36.00"
      specs={["3,500 puffs", "8ml", "5% Nic", "500mAh"]}
      tag="MÁS VENDIDO"
      image={f.image}
      descSection={{
        title: "Descripción completa",
        body: "DRAGBAR ofrece 3,500 puffs de experiencia premium con 8ml de e-liquid y batería de 500mAh. 4 sabores intensos, perfectamente equilibrados. La opción más vendida de HIGH.",
      }}
    >
      <div style={{ color: "var(--green)", fontSize: 11, letterSpacing: "0.18em", fontWeight: 500, marginBottom: 12 }}>
        ELIGE TU SABOR
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {DRAGBAR_FLAVORS.map((fv, i) => (
          <FlavorChip key={fv.id} active={flavorIdx === i} onClick={() => setFlavorIdx(i)}>
            {fv.name}
          </FlavorChip>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={f.id}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{ color: "#888880", fontSize: 14, lineHeight: 1.5, marginBottom: 24 }}
        >
          {f.desc}
        </motion.div>
      </AnimatePresence>
      <QtyControl qty={qty} setQty={setQty} />
      <AddBtn onClick={add} />
      <OrderNowBtn productName="DRAGBAR" selectedFlavor={f.name} quantity={qty} price={36} />
    </ProductRow>
  );
}

/* ─────────── OXBAR ─────────── */

function OxbarPanel() {
  const { addItem } = useCart();
  const [flavorIdx, setFlavorIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const f = OXBAR_FLAVORS[flavorIdx];

  const add = () => {
    addItem({ product: "OXBAR MINI", flavor: f.name, price: 29.9, qty });
    toast("OXBAR MINI", { description: f.name, duration: 2000 });
  };

  return (
    <ProductRow
      brand="OXBAR"
      name="OXBAR MINI"
      price="S/. 29.90"
      specs={["2,200 puffs", "5ml", "5% Nic", "600mAh"]}
      image={f.image}
      descSection={{
        title: "Descripción completa",
        body: "OXBAR MINI: 2,200 caladas en un formato compacto con 5ml de líquido y batería de 600mAh. La opción portátil ideal para el día a día.",
      }}
    >
      <div style={{ color: "var(--green)", fontSize: 11, letterSpacing: "0.18em", fontWeight: 500, marginBottom: 12 }}>
        ELIGE TU SABOR
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        {OXBAR_FLAVORS.map((fv, i) => (
          <FlavorChip key={fv.id} active={flavorIdx === i} onClick={() => setFlavorIdx(i)}>
            {fv.name}
          </FlavorChip>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={f.id}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{ color: "#888880", fontSize: 14, lineHeight: 1.5, marginBottom: 24 }}
        >
          {f.desc}
        </motion.div>
      </AnimatePresence>
      <QtyControl qty={qty} setQty={setQty} />
      <AddBtn onClick={add} />
      <OrderNowBtn productName="OXBAR MINI" selectedFlavor={f.name} quantity={qty} price={29.9} />
    </ProductRow>
  );
}

/* ─────────── LIFE POD (3 products stacked) ─────────── */

function LifePodPanel() {
  return (
    <div>
      <LifePodTheOne />
      <div style={{ height: 1, background: "#1a1a1a" }} />
      <LifePodBattery />
      <div style={{ height: 1, background: "#1a1a1a" }} />
      <LifePodEsencias />
    </div>
  );
}

function LifePodTheOne() {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const add = () => {
    addItem({ product: "LIFE POD THE ONE", flavor: "PASSION MANGO", price: 89.9, qty });
    toast("LIFE POD THE ONE", { description: "PASSION MANGO", duration: 2000 });
  };
  return (
    <ProductRow
      brand="LIFE POD"
      name="LIFE POD THE ONE"
      price="S/. 89.90"
      specs={["40,000 caladas", "22ml", "5% Nic", "USB-C"]}
      tag="FLAGSHIP"
      image={LIFEPOD_THEONE_IMG}
      descSection={{
        title: "Descripción completa",
        body: "El flagship de Life Pod. 40,000 caladas, 22ml de líquido, carga USB-C. Una experiencia tropical premium en cada calada.",
      }}
    >
      <div style={{ color: "var(--green)", fontSize: 11, letterSpacing: "0.18em", fontWeight: 500, marginBottom: 12 }}>
        SABOR
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
        <FlavorChip active>PASSION MANGO</FlavorChip>
      </div>
      <div style={{ color: "#888880", fontSize: 14, lineHeight: 1.5, marginBottom: 24 }}>
        El flagship de la línea. Mango maduro y maracuyá en 40,000 caladas de experiencia tropical premium.
      </div>
      <QtyControl qty={qty} setQty={setQty} />
      <AddBtn onClick={add} />
      <OrderNowBtn productName="LIFE POD THE ONE" selectedFlavor="PASSION MANGO" quantity={qty} price={89.9} />
    </ProductRow>
  );
}

function LifePodBattery() {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const add = () => {
    addItem({ product: "BATERÍA LIFE POD ECO II", price: 38, qty });
    toast("BATERÍA LIFE POD ECO II", { description: "Reutilizable", duration: 2000 });
  };
  return (
    <ProductRow
      brand="LIFE POD"
      name="BATERÍA LIFE POD ECO II"
      price="S/. 38.00"
      specs={["650mAh", "USB-C", "Reutilizable"]}
      image={LIFEPOD_BATTERY_IMG}
      descSection={{
        title: "Descripción completa",
        body: "La batería reutilizable para tus esencias. Compatible con cartuchos Eco y Eco II de hasta 10,000 puffs. La opción inteligente y sostenible.",
      }}
    >
      <div style={{ color: "#888880", fontSize: 14, lineHeight: 1.5, marginBottom: 24 }}>
        La batería reutilizable para tus esencias. Compatible con cartuchos Eco y Eco II de hasta 10,000 puffs.
      </div>
      <QtyControl qty={qty} setQty={setQty} />
      <AddBtn onClick={add} />
      <OrderNowBtn productName="BATERÍA LIFE POD ECO II" quantity={qty} price={38} />
    </ProductRow>
  );
}

function LifePodEsencias() {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(search), 150);
    return () => clearTimeout(t);
  }, [search]);

  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return ESENCIAS_FLAVORS;
    return ESENCIAS_FLAVORS.filter((f) =>
      f.name.toLowerCase().includes(q) || f.profile.toLowerCase().includes(q)
    );
  }, [debounced]);

  const selectedItem = ESENCIAS_FLAVORS.find((f) => f.name === selected);

  const add = () => {
    if (!selected) return;
    addItem({ product: "ESENCIA LIFE POD", flavor: selected, price: 39.9, qty });
    toast("ESENCIA LIFE POD", { description: selected, duration: 2000 });
  };

  return (
    <ProductRow
      brand="LIFE POD"
      name="ESENCIAS LIFE POD"
      price="S/. 39.90 c/u"
      specs={["10,000 caladas", "18ml", "5% Nic"]}
      tag="35 SABORES"
      image={LIFEPOD_ESENCIAS_IMG}
      descSection={{
        title: "Descripción completa",
        body: "35 sabores premium en cartuchos de 18ml con 10,000 caladas cada uno. Compatible con la batería Life Pod Eco II.",
      }}
    >
      <div style={{ color: "var(--green)", fontSize: 11, letterSpacing: "0.18em", fontWeight: 500, marginBottom: 12 }}>
        ELIGE TU ESENCIA
      </div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Buscar sabor..."
        style={{
          width: "100%", background: "transparent",
          border: 0, borderBottom: "1px solid #2a2a2a",
          color: "var(--white)", fontSize: 14, padding: "10px 0",
          outline: "none", marginBottom: 12,
        }}
      />
      <div className="hi-esencias-list" style={{
        maxHeight: 360, overflowY: "auto", marginBottom: 16,
      }}>
        {filtered.map((fv) => {
          const active = selected === fv.name;
          return (
            <button
              key={fv.name}
              onClick={() => setSelected(fv.name)}
              className="hi-esencia-row"
              style={{
                width: "100%", display: "flex", justifyContent: "space-between",
                alignItems: "center", padding: "10px 12px",
                borderBottom: "1px solid #141414",
                background: active ? "rgba(204,255,102,0.04)" : "transparent",
                borderLeft: active ? "2px solid var(--green)" : "2px solid transparent",
                border: "none",
                borderRight: 0,
                cursor: "pointer", textAlign: "left",
              }}
            >
              <span style={{ color: active ? "var(--green)" : "#f5f5f0", fontSize: 14, fontWeight: active ? 600 : 400 }}>
                {fv.name}
              </span>
              <span style={{ color: "#888880", fontSize: 11, fontStyle: "italic" }}>
                {fv.profile}
              </span>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div style={{ color: "#444", fontSize: 13, padding: 20, textAlign: "center" }}>
            Sin resultados.
          </div>
        )}
      </div>
      <AnimatePresence mode="wait">
        {selectedItem && (
          <motion.div
            key={selectedItem.name}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ color: "#888880", fontSize: 14, lineHeight: 1.5, marginBottom: 24 }}
          >
            {selectedItem.name} — <span style={{ fontStyle: "italic" }}>{selectedItem.profile}</span>
          </motion.div>
        )}
      </AnimatePresence>
      <QtyControl qty={qty} setQty={setQty} />
      <AddBtn onClick={add} disabled={!selected} />
      <OrderNowBtn productName="ESENCIA LIFE POD" selectedFlavor={selected} quantity={qty} price={39.9} disabled={!selected} />

      <style>{`
        .hi-esencias-list { scrollbar-width: thin; scrollbar-color: var(--green) #1a1a1a; }
        .hi-esencias-list::-webkit-scrollbar { width: 4px; }
        .hi-esencias-list::-webkit-scrollbar-track { background: #1a1a1a; }
        .hi-esencias-list::-webkit-scrollbar-thumb { background: var(--green); }
        .hi-esencia-row:hover { background: rgba(255,255,255,0.03) !important; }
        @media (max-width: 768px) {
          .hi-esencias-list { max-height: 280px; }
        }
      `}</style>
    </ProductRow>
  );
}