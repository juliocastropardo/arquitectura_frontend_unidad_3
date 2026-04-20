"use client";

import { useEffect, useState } from "react";
import { store } from "@/lib/store";
import {
  orchestrateIncrementFromServer,
  orchestrateLocalIncrement,
} from "@/orchestration/counterOrchestration";
import styles from "./FluxView.module.css";

/**
 * Capa Presentación (Vista): UI, eventos y feedback.
 * No llama a HTTP ni contiene reglas de negocio; delega en orquestación.
 */
export function FluxView() {
  const [count, setCount] = useState(() => store.getState());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return store.subscribe(() => setCount(store.getState()));
  }, []);

  const onServerIncrement = async () => {
    setLoading(true);
    try {
      await orchestrateIncrementFromServer();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className={styles.card}
      aria-labelledby="counter-heading"
      aria-busy={loading}
    >
      <p id="counter-heading" className={styles.eyebrow}>
        Estado en store
      </p>
      <div className={styles.displayBlock}>
        <p className={styles.value} aria-live="polite" aria-atomic="true">
          {count}
        </p>
        {loading ? (
          <span className={styles.status} role="status">
            <span className={styles.spinner} aria-hidden />
            Sincronizando con servidor…
          </span>
        ) : null}
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.btn} ${styles.btnPrimary}`}
          onClick={() => orchestrateLocalIncrement()}
        >
          +1 local
        </button>
        <button
          type="button"
          className={`${styles.btn} ${styles.btnSecondary}`}
          onClick={() => void onServerIncrement()}
          disabled={loading}
        >
          +1 vía API (simulada)
        </button>
      </div>

      <p className={styles.hint}>
        <strong>Local:</strong> orquestación → store.{" "}
        <strong>API:</strong> orquestación → servicio (mock) → mapeo DTO → store. La vista no usa{" "}
        <code>fetch</code>.
      </p>
    </section>
  );
}
