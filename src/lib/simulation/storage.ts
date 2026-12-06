/** Safe wrappers for browser-local demo persistence. They never imply server storage. */
export type StorageReadResult<T> = { value: T; ok: true } | { value: T; ok: false };

export function readJson<T>(storage: Pick<Storage, "getItem">, key: string, fallback: T, normalize: (value: unknown) => T): StorageReadResult<T> {
  try {
    const raw = storage.getItem(key);
    return { value: raw === null ? fallback : normalize(JSON.parse(raw)), ok: true };
  } catch {
    return { value: fallback, ok: false };
  }
}

export function writeJson(storage: Pick<Storage, "setItem">, key: string, value: unknown): boolean {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
