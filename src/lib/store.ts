/**
 * Store mínimo estilo Flux: estado central, dispatch y suscripción.
 * La vista no muta el contador directamente; solo invoca dispatch().
 */
export class Store {
  private count = 0;
  private listeners: Array<() => void> = [];

  getState(): number {
    return this.count;
  }

  dispatch(): void {
    this.count += 1;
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
