import { createFileRoute } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { LegalPage } from "@/components/LegalPage";
import { openWhatsApp } from "@/lib/whatsapp";

export const Route = createFileRoute("/libro-reclamaciones")({
  head: () => ({
    meta: [
      { title: "Libro de Reclamaciones — HIGH." },
      { name: "description", content: "Libro de reclamaciones de HIGH. según la Ley 29571." },
    ],
  }),
  component: LibroPage,
});

const inputStyle: CSSProperties = {
  width: "100%",
  background: "transparent",
  border: 0,
  borderBottom: "1px solid #2a2a2a",
  color: "#f5f5f0",
  fontSize: 15,
  padding: "12px 0",
  outline: "none",
  fontFamily: "Inter Tight, sans-serif",
  borderRadius: 0,
};

const labelStyle: CSSProperties = {
  display: "block",
  color: "#888880",
  fontSize: 11,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  marginBottom: 6,
  marginTop: 24,
  fontFamily: "Inter Tight, sans-serif",
};

function LibroPage() {
  const [form, setForm] = useState({
    nombre: "", dni: "", telefono: "", email: "",
    tipo: "Reclamo", descripcion: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const { nombre, dni, telefono, email, tipo, descripcion } = form;
    const message = `📋 LIBRO DE RECLAMACIONES\n\nNombre: ${nombre}\nDNI: ${dni}\nTeléfono: ${telefono}\nEmail: ${email}\nTipo: ${tipo}\n\nDescripción:\n${descripcion}`;
    openWhatsApp(message);
  };

  return (
    <LegalPage
      title="Libro de Reclamaciones"
      subtitle="Según la Ley 29571 del Código de Protección y Defensa del Consumidor."
    >
      <form onSubmit={submit}>
        <label style={labelStyle}>Nombre completo *</label>
        <input required style={inputStyle} value={form.nombre} onChange={set("nombre")} />

        <label style={labelStyle}>DNI / Documento *</label>
        <input required style={inputStyle} value={form.dni} onChange={set("dni")} />

        <label style={labelStyle}>Teléfono *</label>
        <input required type="tel" style={inputStyle} value={form.telefono} onChange={set("telefono")} />

        <label style={labelStyle}>Email *</label>
        <input required type="email" style={inputStyle} value={form.email} onChange={set("email")} />

        <label style={labelStyle}>Tipo de reclamo</label>
        <select style={{ ...inputStyle, appearance: "none" }} value={form.tipo} onChange={set("tipo")}>
          <option style={{ background: "#0a0a0a" }}>Reclamo</option>
          <option style={{ background: "#0a0a0a" }}>Queja</option>
        </select>

        <label style={labelStyle}>Descripción del reclamo *</label>
        <textarea required rows={4} style={{ ...inputStyle, resize: "vertical", minHeight: 100 }} value={form.descripcion} onChange={set("descripcion")} />

        <button
          type="submit"
          className="btn-solid"
          style={{ marginTop: 36, height: 52, padding: "0 32px", width: "100%" }}
        >
          Enviar reclamación
        </button>

        <p style={{ marginTop: 20, color: "#666", fontSize: 12, fontFamily: "Inter Tight, sans-serif" }}>
          Tu reclamación será atendida en un plazo máximo de 15 días hábiles.
        </p>
      </form>
    </LegalPage>
  );
}