"use client";

import { openDB } from "idb";

const DB_NAME = "puzzle-db";
const STORE_NAME = "progress";

export async function initDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    },
  });
}

export async function saveProgress(key: string, value: any) {
  const db = await initDB();
  await db.put(STORE_NAME, value, key);
}

export async function getProgress(key: string) {
  const db = await initDB();
  return db.get(STORE_NAME, key);
}
