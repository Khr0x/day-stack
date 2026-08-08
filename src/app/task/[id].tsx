import { Host } from '@expo/ui';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';

import { Screen } from '@/components/Screen';
import { TaskForm } from '@/components/TaskForm';
import { deleteTask, getTask, updateTask } from '@/database/taskRepository';
import { colors } from '@/theme/colors';
import type { Task, TaskInput } from '@/types/task';

export default function EditTaskScreen() {
  const db = useSQLiteContext();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [task, setTask] = useState<Task | null>(null);

  useEffect(() => {
    if (id) void getTask(db, id).then(setTask);
  }, [db, id]);

  if (!task) {
    return (
      <Screen edges={['bottom', 'left', 'right']}>
        <Host colorScheme="dark" style={{ flex: 1, backgroundColor: colors.background }} />
      </Screen>
    );
  }

  const save = async (values: TaskInput) => {
    await updateTask(db, task.id, values);
    router.back();
  };

  const remove = async () => {
    await deleteTask(db, task.id);
    router.back();
  };

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <Host colorScheme="dark" seedColor={colors.primary} useViewportSizeMeasurement style={{ flex: 1, backgroundColor: colors.background }}>
        <TaskForm
          initialValues={{ title: task.title, priority: task.priority }}
          submitLabel="Guardar cambios"
          onSubmit={save}
          onDelete={remove}
        />
      </Host>
    </Screen>
  );
}
