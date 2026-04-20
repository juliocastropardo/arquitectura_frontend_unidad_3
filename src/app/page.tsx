import { FluxView } from "@/components/FluxView";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <p className={styles.kicker}>Plataforma logística · demostración técnica</p>
        <h1 className={styles.title}>Patrón Flux en React</h1>
        <p className={styles.lead}>
          Cuatro capas alineadas al diagrama: <strong>presentación</strong> (
          <code>FluxView</code>), <strong>orquestación</strong> (<code>counterOrchestration</code>
          ), <strong>store</strong> (<code>store.ts</code>) y <strong>servicios/API</strong> (
          <code>counterApi</code>). La vista no llama a HTTP: delega en orquestación, que despacha
          acciones tipadas al store.
        </p>
      </header>
      <FluxView />
    </main>
  );
}
