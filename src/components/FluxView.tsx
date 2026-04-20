"use client";

import { useEffect, useState } from "react";
import { store } from "@/lib/store";

/**
 * Vista: solo renderiza estado del store y despacha acciones.
 * Flujo unidireccional: UI → dispatch → store → subscribe → re-render.
 */
export function FluxView() {
  const [count, setCount] = useState(() => store.getState());

  useEffect(() => {
    return store.subscribe(() => setCount(store.getState()));
  }, []);

  return (
    <section
      style={{
        marginTop: "1.25rem",
        padding: "1rem 1.25rem",
        border: "1px solid #cbd5e1",
        borderRadius: "8px",
        maxWidth: "320px",
        background: "#f8fafc",
      }}
    >
      <p style={{ margin: "0 0 0.75rem", fontSize: "1.1rem" }}>
        Contador: <strong>{count}</strong>
      </p>
      <button
        type="button"
        onClick={() => store.dispatch()}
        style={{
          padding: "0.5rem 1rem",
          borderRadius: "6px",
          border: "1px solid #2563eb",
          background: "#2563eb",
          color: "#fff",
          cursor: "pointer",
          fontSize: "0.95rem",
        }}
      >
        Incrementar
      </button>
    </section>
  );
}
