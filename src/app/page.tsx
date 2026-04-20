import { FluxView } from "@/components/FluxView";

export default function Home() {
  return (
    <main
      style={{
        padding: "2rem 1.5rem",
        maxWidth: "720px",
        margin: "0 auto",
      }}
    >
      <header style={{ marginBottom: "1.5rem" }}>
        <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>
          Plataforma logística (contexto) — demostración técnica
        </p>
        <h1 style={{ margin: "0.35rem 0 0", fontSize: "1.75rem" }}>
          Prototipo: patrón Flux en React
        </h1>
        <p style={{ margin: "0.75rem 0 0", lineHeight: 1.55, color: "#334155" }}>
          Vista mínima acoplada a un <strong>store</strong> central. La interfaz dispara
          una acción (<code>dispatch</code>); el store notifica suscriptores y la UI se
          actualiza sin mutar estado desde el componente.
        </p>
      </header>
      <FluxView />
    </main>
  );
}
