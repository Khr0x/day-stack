import { SQLiteProvider } from 'expo-sqlite';
import { DarkTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { DATABASE_NAME, migrateDbIfNeeded } from '@/database/database';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrateDbIfNeeded}>
        <ThemeProvider value={DarkTheme}>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="task/[id]" options={{ presentation: 'modal', headerShown: true, title: 'Editar tarea' }} />
            <Stack.Screen name="day/[date]" options={{ headerShown: true, title: 'Día' }} />
          </Stack>
        </ThemeProvider>
      </SQLiteProvider>
    </SafeAreaProvider>
  );
}
