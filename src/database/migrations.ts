import type { SQLiteDatabase } from 'expo-sqlite';

export async function migrateDbIfNeeded(db: SQLiteDatabase): Promise<void> {
  const version = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');

  if ((version?.user_version ?? 0) >= 1) return;

  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS tasks (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      priority INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'inbox',
      created_at TEXT NOT NULL,
      completed_at TEXT,
      day TEXT
    );

    CREATE INDEX IF NOT EXISTS tasks_status_day ON tasks(status, day);
    CREATE INDEX IF NOT EXISTS tasks_day ON tasks(day);

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );

    INSERT OR IGNORE INTO settings (key, value) VALUES ('maxDailyTasks', '5');
    INSERT OR IGNORE INTO settings (key, value) VALUES ('theme', 'dark');
    PRAGMA user_version = 1;
  `);
}
