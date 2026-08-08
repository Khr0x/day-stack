import type { SQLiteDatabase } from 'expo-sqlite';

import { assertDailyCapacity, completedStatus, localDay } from '@/domain/taskRules';
import type { AppSettings, Task, TaskInput, TaskPriority, TaskStatus } from '@/types/task';

type TaskRow = {
  id: string;
  title: string;
  priority: number;
  status: TaskStatus;
  created_at: string;
  completed_at: string | null;
  day: string | null;
};

const taskColumns =
  'id, title, priority, status, created_at, completed_at, day';

function fromRow(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    priority: row.priority as TaskPriority,
    status: row.status,
    createdAt: row.created_at,
    completedAt: row.completed_at,
    day: row.day,
  };
}

export async function listToday(db: SQLiteDatabase, day = localDay()): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `SELECT ${taskColumns} FROM tasks WHERE day = ? ORDER BY created_at ASC`,
    day,
  );
  return rows.map(fromRow);
}

export async function listInbox(db: SQLiteDatabase): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `SELECT ${taskColumns} FROM tasks WHERE status = 'inbox' ORDER BY created_at ASC`,
  );
  return rows.map(fromRow);
}

export async function listHistory(db: SQLiteDatabase): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `SELECT ${taskColumns} FROM tasks WHERE day IS NOT NULL ORDER BY day DESC, created_at ASC`,
  );
  return rows.map(fromRow);
}

export async function getTask(db: SQLiteDatabase, id: string): Promise<Task | null> {
  const row = await db.getFirstAsync<TaskRow>(
    `SELECT ${taskColumns} FROM tasks WHERE id = ?`,
    id,
  );
  return row ? fromRow(row) : null;
}

export async function getDayTasks(db: SQLiteDatabase, day: string): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    `SELECT ${taskColumns} FROM tasks WHERE day = ? ORDER BY created_at ASC`,
    day,
  );
  return rows.map(fromRow);
}

export async function createTask(db: SQLiteDatabase, input: TaskInput): Promise<string> {
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  await db.runAsync(
    `INSERT INTO tasks (id, title, priority, status, created_at, completed_at, day)
     VALUES (?, ?, ?, 'inbox', ?, NULL, NULL)`,
    id,
    input.title.trim(),
    input.priority,
    new Date().toISOString(),
  );
  return id;
}

export async function updateTask(
  db: SQLiteDatabase,
  id: string,
  input: TaskInput,
): Promise<void> {
  await db.runAsync(
    'UPDATE tasks SET title = ?, priority = ? WHERE id = ?',
    input.title.trim(),
    input.priority,
    id,
  );
}

export async function moveToToday(
  db: SQLiteDatabase,
  id: string,
  maximum: number,
  day = localDay(),
): Promise<void> {
  await db.withExclusiveTransactionAsync(async (transaction) => {
    const result = await transaction.getFirstAsync<{ count: number }>(
      "SELECT COUNT(*) AS count FROM tasks WHERE day = ? AND status IN ('today', 'completed')",
      day,
    );
    assertDailyCapacity(result?.count ?? 0, maximum);
    await transaction.runAsync(
      "UPDATE tasks SET status = 'today', day = ?, completed_at = NULL WHERE id = ? AND status = 'inbox'",
      day,
      id,
    );
  });
}

export async function setCompleted(
  db: SQLiteDatabase,
  id: string,
  complete: boolean,
): Promise<void> {
  await db.runAsync(
    'UPDATE tasks SET status = ?, completed_at = ? WHERE id = ?',
    completedStatus(complete),
    complete ? new Date().toISOString() : null,
    id,
  );
}

export async function deleteTask(db: SQLiteDatabase, id: string): Promise<void> {
  await db.runAsync('DELETE FROM tasks WHERE id = ?', id);
}

export async function getSettings(db: SQLiteDatabase): Promise<AppSettings> {
  const rows = await db.getAllAsync<{ key: string; value: string }>(
    'SELECT key, value FROM settings',
  );
  const values = new Map(rows.map((row) => [row.key, row.value]));
  return {
    maxDailyTasks: Number(values.get('maxDailyTasks') ?? 5),
    theme: 'dark',
  };
}

export async function updateMaxDailyTasks(db: SQLiteDatabase, maximum: number): Promise<void> {
  await db.runAsync(
    "UPDATE settings SET value = ? WHERE key = 'maxDailyTasks'",
    String(Math.max(1, Math.min(99, Math.trunc(maximum)))),
  );
}

export async function clearAll(db: SQLiteDatabase): Promise<void> {
  await db.runAsync('DELETE FROM tasks');
}
