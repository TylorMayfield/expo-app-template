/**
 * SQLite database initialization and helpers.
 * Uses expo-sqlite for persistent local storage.
 */
import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase | null = null;

export async function initDatabase() {
  try {
    db = await SQLite.openDatabaseAsync("app.db");

    // Example: Create a sample table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        created_at INTEGER DEFAULT (strftime('%s', 'now'))
      );
    `);
  } catch (error) {
    console.warn("SQLite init failed:", error);
  }
}

export function getDatabase() {
  return db;
}

export async function addItem(name: string) {
  if (!db) return;
  await db.runAsync("INSERT INTO items (name) VALUES (?)", [name]);
}

export async function getItems() {
  if (!db) return [];
  const result = await db.getAllAsync("SELECT * FROM items ORDER BY created_at DESC");
  return result as { id: number; name: string; created_at: number }[];
}
