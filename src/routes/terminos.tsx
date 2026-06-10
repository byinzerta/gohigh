import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, LegalSection } from "@/components/LegalPage";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos y Condiciones — HIGH." },
      { name: "description", content: "Términos y condiciones de uso de HIGH. Vapes premium en Perú." },
    ],
  }),
  component: TerminosPage,
});

function TerminosPage() {
  return (
    <LegalPage title="Términos y Condiciones" subtitle="Última actualización: Junio 2025">
      <p style={{ marginBottom: 32 }}>
        Al acceder y realizar pedidos a través de HIGH., usted acepta los siguientes términos:
      </p>
      <LegalSection title="Mayoría de edad">
        Nuestros productos están dirigidos exclusivamente a personas mayores de 18 años. Al ingresar al sitio, confirma ser mayor de edad. HIGH. no se responsabiliza por el uso indebido de sus productos por menores de edad.
      </LegalSection>
      <LegalSection title="Pedidos y pagos">
        Los pedidos se coordinan a través de WhatsApp. Aceptamos Yape, Plin, transferencia bancaria y efectivo en entregas locales. El pedido se confirma una vez recibido el pago.
      </LegalSection>
      <LegalSection title="Envíos">
        Los envíos se coordinan directamente con el cliente vía WhatsApp. Los tiempos de entrega varían según la ciudad. En Piura ofrecemos entrega el mismo día sujeto a disponibilidad.
      </LegalSection>
      <LegalSection title="Productos">
        Todos nuestros productos son originales y verificados. HIGH. trabaja exclusivamente con marcas certificadas: DRAGBAR, Life Pod y OXBAR MINI.
      </LegalSection>
      <LegalSection title="Advertencia de salud">
        Los productos que comercializamos contienen nicotina, una sustancia que crea dependencia. No recomendados para no fumadores, menores de edad, mujeres embarazadas o personas con condiciones cardíacas.
      </LegalSection>
    </LegalPage>
  );
}