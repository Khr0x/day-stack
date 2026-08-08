import { Button, Column, Host, Text, TextInput } from '@expo/ui';
import { useCallback, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';
import { useFocusEffect } from 'expo-router';

import { clearAll, getSettings, updateMaxDailyTasks } from '@/database/taskRepository';
import { Screen } from '@/components/Screen';
import { colors } from '@/theme/colors';

export default function SettingsScreen() {
  const db = useSQLiteContext();
  const [maximum, setMaximum] = useState(5);
  const [draft, setDraft] = useState('5');
  const [saved, setSaved] = useState(false);

  useFocusEffect(
    useCallback(() => {
      void getSettings(db).then((settings) => {
        setMaximum(settings.maxDailyTasks);
        setDraft(String(settings.maxDailyTasks));
      });
    }, [db]),
  );

  const save = async () => {
    const next = Number(draft);
    if (!Number.isFinite(next) || next < 1) return;
    await updateMaxDailyTasks(db, next);
    setMaximum(Math.max(1, Math.min(99, Math.trunc(next))));
    setSaved(true);
  };

  const reset = async () => {
    await clearAll(db);
    setSaved(true);
  };

  return (
    <Screen>
      <Host colorScheme="dark" seedColor={colors.primary} useViewportSizeMeasurement style={{ flex: 1, backgroundColor: colors.background }}>
        <Column spacing={16} style={{ padding: 20 }}>
        <Text textStyle={{ color: colors.text, fontSize: 28, fontWeight: 'bold' }}>Configuración</Text>
        <Text textStyle={{ color: colors.muted }}>{`Máximo de tareas diarias: ${maximum}`}</Text>
        <TextInput
          key={String(maximum)}
          defaultValue={draft}
          onChangeText={setDraft}
          keyboardType="number-pad"
          placeholder="5"
          testID="max-daily-tasks"
        />
        <Button label="Guardar límite" onPress={() => void save()} />
        <Button label="Borrar todos los datos" variant="text" onPress={() => void reset()} />
        {saved ? <Text textStyle={{ color: colors.success }}>Guardado.</Text> : null}
        </Column>
      </Host>
    </Screen>
  );
}
