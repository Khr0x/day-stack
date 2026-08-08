import { Button, Column, Host, List, Row, Spacer, Text } from '@expo/ui';
import { fillMaxWidth } from '@expo/ui/jetpack-compose/modifiers';
import { frame } from '@expo/ui/swift-ui/modifiers';
import { Platform } from 'react-native';
import { useCallback, useMemo, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { router, useFocusEffect } from 'expo-router';

import { EmptyState } from '@/components/EmptyState';
import { NewTaskSheet } from '@/components/NewTaskSheet';
import { ProgressCard } from '@/components/ProgressCard';
import { Screen } from '@/components/Screen';
import { TaskRow } from '@/components/TaskRow';
import { deleteTask, getSettings, setCompleted } from '@/database/taskRepository';
import { colors, radii } from '@/theme/colors';
import { useTaskStore } from '@/stores/taskStore';

export default function TodayScreen() {
  const db = useSQLiteContext();
  const today = useTaskStore((state) => state.today);
  const refreshToday = useTaskStore((state) => state.refreshToday);
  const [maximum, setMaximum] = useState(5);
  const [isNewTaskPresented, setNewTaskPresented] = useState(false);
  const [view, setView] = useState<'all' | 'today' | 'week'>('today');

  useFocusEffect(
    useCallback(() => {
      void Promise.all([refreshToday(db), getSettings(db).then((settings) => setMaximum(settings.maxDailyTasks))]);
    }, [db, refreshToday]),
  );

  const completed = today.filter((task) => task.status === 'completed').length;
  const viewOptions = useMemo(
    () => [
      { key: 'all' as const, label: 'Todas', count: today.length },
      { key: 'today' as const, label: 'Hoy', count: today.length },
      { key: 'week' as const, label: 'Semana', count: today.length },
    ],
    [today.length],
  );

  const toggle = async (id: string, complete: boolean) => {
    await setCompleted(db, id, complete);
    await refreshToday(db);
  };

  const remove = async (id: string) => {
    await deleteTask(db, id);
    await refreshToday(db);
  };

  return (
    <Screen>
      <Host colorScheme="dark" seedColor={colors.primary} useViewportSizeMeasurement style={{ flex: 1, backgroundColor: colors.background }}>
        <Column spacing={20} style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 112 }}>
          <Row alignment="center">
            <Text textStyle={{ color: colors.primary, fontSize: 12, fontWeight: 'bold', letterSpacing: 3 }}>DAYSTACK</Text>
            <Spacer flexible />
            <Column
              alignment="center"
              onPress={() => router.push('/settings')}
              style={{ borderColor: colors.surfaceElevated, borderRadius: radii.pill, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 10 }}
            >
              <Text textStyle={{ color: colors.text, fontSize: 18 }}>···</Text>
            </Column>
          </Row>
          <Column spacing={4}>
            <Text textStyle={{ color: colors.text, fontSize: 30, fontWeight: 'bold' }}>Hola, hoy subimos.</Text>
            <Text textStyle={{ color: colors.muted, fontSize: 14 }}>{formatToday()}</Text>
          </Column>
          <Text textStyle={{ color: colors.muted, fontSize: 15 }}>Una cosa clara. Un siguiente paso.</Text>
          <Row spacing={8}>
            {viewOptions.map((option) => {
              const selected = view === option.key;
              return (
                <Column
                  key={option.key}
                  alignment="center"
                  onPress={() => setView(option.key)}
                  style={{
                    backgroundColor: selected ? colors.primary : colors.surface,
                    borderColor: selected ? colors.primary : colors.surfaceElevated,
                    borderRadius: radii.pill,
                    borderWidth: 1,
                    paddingHorizontal: 14,
                    paddingVertical: 10,
                  }}
                >
                  <Text textStyle={{ color: selected ? colors.text : colors.muted, fontSize: 14, fontWeight: selected ? 'bold' : 'normal' }}>
                    {`${option.label} ${option.count}`}
                  </Text>
                </Column>
              );
            })}
          </Row>
          <ProgressCard completed={completed} maximum={maximum} />
          {today.length ? (
            <List testID="today-list">
              {today.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={(complete) => void toggle(task.id, complete)}
                  onPress={() => router.push(`/task/${task.id}`)}
                  onDelete={() => void remove(task.id)}
                />
              ))}
            </List>
          ) : (
            <EmptyState message="Elige hasta cinco cosas para terminar hoy." />
          )}
          <Button
            variant="text"
            modifiers={
              Platform.OS === 'android'
                ? [fillMaxWidth()]
                : Platform.OS === 'ios'
                  ? [frame({ maxWidth: 1000 })]
                  : undefined
            }
            onPress={() => setNewTaskPresented(true)}
            style={{ backgroundColor: colors.primary, borderRadius: radii.pill, paddingHorizontal: 16 }}
          >
            <Text textStyle={{ color: colors.text, fontSize: 16, fontWeight: 'bold' }}>＋ Nueva tarea</Text>
          </Button>
        </Column>
      </Host>
      <NewTaskSheet
        isPresented={isNewTaskPresented}
        onDismiss={() => setNewTaskPresented(false)}
        onSaved={() => refreshToday(db)}
      />
    </Screen>
  );
}

function formatToday(): string {
  return new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
}
