import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const Route = createFileRoute("/devoluciones")({
  head: () => ({
    meta: [
      { title: "Política de Devoluciones — HIGH." },
      { name: "description", content: "Política de cambios y devoluciones de HIGH." },
    ],
  }),
  component: DevolucionesPage,
});

function DevolucionesPage() {
  return (
    <LegalPage title="Política de Devoluciones" subtitle="Última actualización: Junio 2025">
      <LegalSection title="Cambios y devoluciones">
        Aceptamos cambios de productos defectuosos dentro de las 48 horas de recibido el pedido. El producto debe estar en su empaque original y sin uso.
      </LegalSection>
      <LegalSection title="Proceso">
        Contáctanos por WhatsApp al +51 933 191 484 con foto o video del producto defectuoso. Evaluamos cada caso individualmente y coordinamos el cambio sin costo adicional.
      </LegalSection>
      <LegalSection title="Excepciones">
        No aceptamos devoluciones por cambio de sabor o arrepentimiento de compra. Los productos dañados por mal uso no aplican para cambio.
      </LegalSection>
      <LegalSection title="Reembolsos">
        En casos excepcionales aprobados por HIGH., el reembolso se realiza por el mismo medio de pago original en un plazo de 3 a 5 días hábiles.
      </LegalSection>
    </LegalPage>
  );
}