type Handler = (...args: any[]) => void;

export class EventBus {
  private map = new Map<string, Set<Handler>>();

  on(event: string, fn: Handler): () => void {
    let set = this.map.get(event);
    if (!set) { set = new Set(); this.map.set(event, set); }
    set.add(fn);
    return () => set!.delete(fn);
  }

  emit(event: string, ...args: any[]): void {
    const set = this.map.get(event);
    if (!set) return;
    for (const fn of [...set]) fn(...args);
  }

  clear(): void { this.map.clear(); }
}
