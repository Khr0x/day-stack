export type TaskStatus = 'inbox' | 'today' | 'completed';
export type TaskPriority = 0 | 1 | 2;

export type Task = {
  id: string;
  title: string;
  priority: TaskPriority;
  status: TaskStatus;
  createdAt: string;
  completedAt: string | null;
  day: string | null;
};

export type TaskInput = {
  title: string;
  priority: TaskPriority;
};

export type AppSettings = {
  maxDailyTasks: number;
  theme: 'dark';
};
