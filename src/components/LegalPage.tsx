import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function LegalPage({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <main style={{ background: "#0a0a0a", minHeight: "100vh", color: "#f5f5f0" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "80px 24px" }}>
        <Link
          to="/"
          style={{
            color: "#CCFF66",
            fontSize: 14,
            fontWeight: 500,
            letterSpacing: "0.08em",
            textDecoration: "none",
            display: "inline-block",
            marginBottom: 48,
            fontFamily: "Inter Tight, sans-serif",
          }}
        >
          ← Volver
        </Link>
        <h1
          style={{
            fontFamily: "Unbounded, sans-serif",
            fontSize: "clamp(32px, 6vw, 48px)",
            fontWeight: 800,
            color: "#f5f5f0",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{ color: "#888880", fontSize: 14, marginTop: 16, fontFamily: "Inter Tight, sans-serif" }}>
            {subtitle}
          </p>
        )}
        <div
          style={{
            marginTop: 48,
            color: "#888880",
            fontSize: 16,
            lineHeight: 1.8,
            fontFamily: "Inter Tight, sans-serif",
          }}
        >
          {children}
        </div>
      </div>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: 32 }}>
      <h2
        style={{
          fontFamily: "Unbounded, sans-serif",
          color: "#f5f5f0",
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}