import { Column, Text } from '@expo/ui';

import { colors } from '@/theme/colors';

export function EmptyState({ message }: { message: string }) {
  return (
    <Column spacing={8} style={{ padding: 24 }}>
      <Text textStyle={{ color: colors.text, fontSize: 18, fontWeight: 'bold' }}>Nada por aquí</Text>
      <Text textStyle={{ color: colors.muted, fontSize: 15 }}>{message}</Text>
    </Column>
  );
}
