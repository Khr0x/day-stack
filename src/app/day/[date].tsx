import { Column, Host, List, Text } from '@expo/ui';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';

import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { TaskRow } from '@/components/TaskRow';
import { getDayTasks } from '@/database/taskRepository';
import { colors } from '@/theme/colors';
import type { Task } from '@/types/task';

export default function DayDetailScreen() {
  const db = useSQLiteContext();
  const { date } = useLocalSearchParams<{ date: string }>();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (date) void getDayTasks(db, date).then(setTasks);
  }, [db, date]);

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <Host colorScheme="dark" seedColor={colors.primary} useViewportSizeMeasurement style={{ flex: 1, backgroundColor: colors.background }}>
        <Column spacing={16} style={{ padding: 20 }}>
        <Text textStyle={{ color: colors.text, fontSize: 24, fontWeight: 'bold' }}>{date ?? 'Día'}</Text>
        {tasks.length ? (
          <List>
            {tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
              />
            ))}
          </List>
        ) : (
          <EmptyState message="No hay tareas para este día." />
        )}
        </Column>
      </Host>
    </Screen>
  );
}
