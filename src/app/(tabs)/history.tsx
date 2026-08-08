import { Column, Host, List, ListItem, Text } from '@expo/ui';
import { useCallback, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { router, useFocusEffect } from 'expo-router';

import { EmptyState } from '@/components/EmptyState';
import { Screen } from '@/components/Screen';
import { listHistory } from '@/database/taskRepository';
import { colors } from '@/theme/colors';
import type { Task } from '@/types/task';

export default function HistoryScreen() {
  const db = useSQLiteContext();
  const [tasks, setTasks] = useState<Task[]>([]);

  useFocusEffect(
    useCallback(() => {
      void listHistory(db).then(setTasks);
    }, [db]),
  );

  const days = [...new Set(tasks.map((task) => task.day).filter(Boolean))] as string[];

  return (
    <Screen>
      <Host colorScheme="dark" seedColor={colors.primary} useViewportSizeMeasurement style={{ flex: 1, backgroundColor: colors.background }}>
        <Column spacing={16} style={{ padding: 20 }}>
        <Text textStyle={{ color: colors.text, fontSize: 28, fontWeight: 'bold' }}>Historial</Text>
        {days.length ? (
          <List>
            {days.map((day) => {
              const dayTasks = tasks.filter((task) => task.day === day);
              const completed = dayTasks.filter((task) => task.status === 'completed').length;
              return (
                <ListItem
                  key={day}
                  onPress={() => router.push(`/day/${day}`)}
                  supportingText={`${completed} / ${dayTasks.length} completadas`}
                >
                  {formatDay(day)}
                </ListItem>
              );
            })}
          </List>
        ) : (
          <EmptyState message="Tus días completados aparecerán aquí." />
        )}
        </Column>
      </Host>
    </Screen>
  );
}

function formatDay(day: string): string {
  const date = new Date(`${day}T12:00:00`);
  return new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short' }).format(date);
}
