import { create } from 'zustand';
import type { SQLiteDatabase } from 'expo-sqlite';

import { listInbox, listToday } from '@/database/taskRepository';
import type { Task } from '@/types/task';

type TaskStore = {
  today: Task[];
  inbox: Task[];
  loading: boolean;
  refreshToday: (db: SQLiteDatabase) => Promise<void>;
  refreshInbox: (db: SQLiteDatabase) => Promise<void>;
};

export const useTaskStore = create<TaskStore>((set) => ({
  today: [],
  inbox: [],
  loading: false,
  refreshToday: async (db) => {
    set({ loading: true });
    set({ today: await listToday(db), loading: false });
  },
  refreshInbox: async (db) => {
    set({ loading: true });
    set({ inbox: await listInbox(db), loading: false });
  },
}));
