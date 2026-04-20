/**
 * Capa Estado central (Store): fuente única de verdad, dispatch y suscripción.
 * Recibe acciones tipadas; la lógica pura de transición vive aquí (estilo reducer mínimo).
 */

export type CounterAction =
  | { type: "INCREMENT" }
  | { type: "SET_COUNT"; payload: number };

export class Store {
  private count = 0;
  private listeners: Array<() => void> = [];

  getState(): number {
    return this.count;
  }

  dispatch(action: CounterAction): void {
    if (action.type === "INCREMENT") {
      this.count += 1;
    } else if (action.type === "SET_COUNT") {
      this.count = action.payload;
    }
    this.listeners.forEach((listener) => listener());
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }
}

export const store = new Store();
