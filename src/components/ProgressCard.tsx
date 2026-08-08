import { Column, RNHostView, Row, Text } from '@expo/ui';
import { View } from 'react-native';

import { colors, radii, spacing, typeScale } from '@/theme/colors';

export function ProgressCard({ completed, maximum }: { completed: number; maximum: number }) {
  const percent = maximum > 0 ? Math.min(100, Math.round((completed / maximum) * 100)) : 0;
  const message = percent === 100 ? 'Stack completo. Buen trabajo.' : percent > 0 ? 'Vas tomando impulso.' : 'Elige tu siguiente movimiento.';

  return (
    <Column
      spacing={spacing.sm}
      style={{ backgroundColor: colors.surfaceElevated, borderRadius: radii.sheet, padding: spacing.xl }}
      testID="progress-card"
    >
      <Row alignment="center" spacing={spacing.sm}>
        <Text textStyle={{ color: colors.primary, fontSize: typeScale.caption, fontWeight: 'bold', letterSpacing: 2 }}>TU STACK</Text>
        <Text textStyle={{ color: colors.muted, fontSize: typeScale.caption }}>Hoy</Text>
      </Row>
      <Text textStyle={{ color: colors.text, fontSize: typeScale.display, fontWeight: 'bold' }}>
        {`${completed} / ${maximum} completadas`}
      </Text>
      <Row style={{ backgroundColor: colors.surface, borderRadius: radii.pill, height: 8 }}>
        <RNHostView>
          <View style={{ height: 8, width: '100%' }}>
            <View style={{ backgroundColor: colors.primary, borderRadius: radii.pill, height: 8, width: `${percent}%` }} />
          </View>
        </RNHostView>
      </Row>
      <Text textStyle={{ color: colors.muted, fontSize: typeScale.body }}>{message}</Text>
    </Column>
  );
}
