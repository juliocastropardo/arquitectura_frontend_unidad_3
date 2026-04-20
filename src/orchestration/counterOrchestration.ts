/**
 * Capa Orquestación — Acciones / casos de uso:
 * coordina efectos asíncronos (API) y traduce resultados en acciones hacia el Store.
 * No contiene reglas de negocio duplicadas del dominio remoto; delega en servicios.
 */

import { store } from "@/lib/store";
import { fetchServerIncrement } from "@/services/counterApi";

/** Incremento solo en cliente (sin I/O). */
export function orchestrateLocalIncrement(): void {
  store.dispatch({ type: "INCREMENT" });
}

/**
 * Caso de uso: pedir al servidor el siguiente valor y reflejarlo en el Store.
 * La Vista llama a esta función; no llama al fetch HTTP directamente.
 */
export async function orchestrateIncrementFromServer(): Promise<void> {
  const current = store.getState();
  const next = await fetchServerIncrement(current);
  store.dispatch({ type: "SET_COUNT", payload: next });
}
