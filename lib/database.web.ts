/**
 * Web stub - SQLite uses WASM on web and requires extra config.
 * Use in-memory or localStorage for web if needed.
 */
export async function initDatabase() {
  // No-op on web - use AsyncStorage or similar for web persistence
}

export function getDatabase() {
  return null;
}

export async function addItem(_name: string) {
  // No-op on web
}

export async function getItems() {
  return [];
}
