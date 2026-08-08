import { Button, Column, Host, List, Text } from '@expo/ui';
import { useCallback, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { router, useFocusEffect } from 'expo-router';

import { EmptyState } from '@/components/EmptyState';
import { NewTaskSheet } from '@/components/NewTaskSheet';
import { Screen } from '@/components/Screen';
import { TaskRow } from '@/components/TaskRow';
import { getSettings, deleteTask, moveToToday } from '@/database/taskRepository';
import { colors } from '@/theme/colors';
import { useTaskStore } from '@/stores/taskStore';

export default function InboxScreen() {
  const db = useSQLiteContext();
  const inbox = useTaskStore((state) => state.inbox);
  const refreshInbox = useTaskStore((state) => state.refreshInbox);
  const refreshToday = useTaskStore((state) => state.refreshToday);
  const [error, setError] = useState('');
  const [isNewTaskPresented, setNewTaskPresented] = useState(false);

  useFocusEffect(
    useCallback(() => {
      void refreshInbox(db);
    }, [db, refreshInbox]),
  );

  const move = async (id: string) => {
    setError('');
    try {
      const settings = await getSettings(db);
      await moveToToday(db, id, settings.maxDailyTasks);
      await Promise.all([refreshInbox(db), refreshToday(db)]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo mover la tarea.');
    }
  };

  const remove = async (id: string) => {
    await deleteTask(db, id);
    await refreshInbox(db);
  };

  return (
    <Screen>
      <Host colorScheme="dark" seedColor={colors.primary} useViewportSizeMeasurement style={{ flex: 1, backgroundColor: colors.background }}>
        <Column spacing={16} style={{ padding: 20 }}>
          <Column spacing={4}>
            <Text textStyle={{ color: colors.primary, fontSize: 13, fontWeight: 'bold', letterSpacing: 3 }}>INBOX</Text>
            <Text textStyle={{ color: colors.muted, fontSize: 14 }}>Guarda aquí lo que todavía no sube a tu día.</Text>
          </Column>
          {error ? <Text textStyle={{ color: colors.warning }}>{error}</Text> : null}
          {inbox.length ? (
            <List testID="inbox-list">
              {inbox.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onPress={() => router.push(`/task/${task.id}`)}
                  onDelete={() => void remove(task.id)}
                  onMoveToToday={() => void move(task.id)}
                />
              ))}
            </List>
          ) : (
            <EmptyState message="Guarda aquí lo que quieres hacer después." />
          )}
          <Button
            label="+ Nueva tarea"
            onPress={() => setNewTaskPresented(true)}
            style={{ backgroundColor: colors.primary, borderRadius: 999, paddingVertical: 12 }}
          />
        </Column>
      </Host>
      <NewTaskSheet
        isPresented={isNewTaskPresented}
        onDismiss={() => setNewTaskPresented(false)}
        onSaved={() => refreshInbox(db)}
      />
    </Screen>
  );
}
