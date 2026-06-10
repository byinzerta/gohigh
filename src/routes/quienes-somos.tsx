import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/quienes-somos")({
  head: () => ({
    meta: [
      { title: "Quiénes Somos — HIGH." },
      { name: "description", content: "HIGH. nació en Piura para traer los mejores vapes del mundo al mercado peruano." },
    ],
  }),
  component: QuienesSomosPage,
});

function QuienesSomosPage() {
  return (
    <LegalPage title="Quiénes Somos">
      <p style={{ marginBottom: 20 }}>
        HIGH. nació en Piura con una obsesión: traer los mejores vapes del mundo al mercado peruano, sin intermediarios y con la calidad que mereces.
      </p>
      <p style={{ marginBottom: 20 }}>
        No somos una tienda genérica. Somos una marca con identidad propia, construida por personas que viven lo que venden.
      </p>
      <p style={{ marginBottom: 20 }}>
        Cada producto que elegimos, cada marca que representamos, lo hacemos porque lo probamos, lo vivimos y lo aprobamos.
      </p>
      <p style={{ marginBottom: 20 }}>
        Trabajamos con las marcas más buscadas del mercado: DRAGBAR, Life Pod y OXBAR MINI — todas verificadas, todas originales.
      </p>
      <p style={{ marginBottom: 32 }}>
        Nuestro compromiso es simple: calidad real, atención directa, y una experiencia que va más allá de la compra.
      </p>
      <p style={{ color: "#CCFF66", fontStyle: "italic", fontSize: 20 }}>
        Not just high. Higher.
      </p>
    </LegalPage>
  );
}