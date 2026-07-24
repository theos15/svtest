import { persistentAtom } from "@nanostores/persistent";

// A shared, persisted piece of state. Every island that reads `$count`
// stays in sync, and the value survives a page reload via localStorage.
export const $count = persistentAtom<number>("svtest:count", 0, {
  encode: String,
  decode: Number,
});

export function increment(): void {
  $count.set($count.get() + 1);
}

export function reset(): void {
  $count.set(0);
}
