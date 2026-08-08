import { Button, Checkbox, Column, Row, Text } from '@expo/ui';

import { colors, priorityColors, radii, spacing, typeScale } from '@/theme/colors';
import type { Task } from '@/types/task';

type TaskRowProps = {
  task: Task;
  onToggle?: (complete: boolean) => void;
  onPress?: () => void;
  onDelete?: () => void;
  onMoveToToday?: () => void;
};

export function TaskRow({ task, onToggle, onPress, onDelete, onMoveToToday }: TaskRowProps) {
  const priority = task.priority === 2 ? priorityColors.high : task.priority === 1 ? priorityColors.medium : priorityColors.low;
  const priorityLabel = task.priority === 2 ? 'Alta' : task.priority === 1 ? 'Media' : 'Baja';
  const completed = task.status === 'completed';

  return (
    <Column
      spacing={spacing.lg}
      onPress={onPress}
      style={{
        backgroundColor: priority.background,
        borderRadius: radii.card,
        opacity: completed ? 0.62 : 1,
        padding: spacing.xl,
      }}
      testID={`task-card-${task.id}`}
    >
      <Row alignment="center" spacing={spacing.sm}>
        <Column style={{ backgroundColor: priority.chip, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>
          <Text textStyle={{ color: priority.text, fontSize: typeScale.caption, fontWeight: 'bold', letterSpacing: 0.5 }}>{priorityLabel.toUpperCase()}</Text>
        </Column>
        <Text textStyle={{ color: completed ? colors.muted : priority.text, fontSize: typeScale.caption, fontWeight: 'bold' }}>
          {completed ? 'COMPLETADA' : 'EN TU STACK'}
        </Text>
        {onPress ? <Button label="Editar" variant="text" onPress={onPress} style={{ paddingHorizontal: spacing.sm }} /> : null}
      </Row>

      <Text textStyle={{ color: completed ? colors.muted : priority.text, fontSize: 24, fontWeight: 'bold' }}>
        {task.title}
      </Text>

      <Row alignment="center" spacing={spacing.sm}>
        <Checkbox
          value={completed}
          onValueChange={onToggle ?? (() => undefined)}
          disabled={!onToggle}
          label=""
          testID={`task-checkbox-${task.id}`}
        />
        <Text textStyle={{ color: completed ? colors.muted : priority.text, fontSize: typeScale.caption }}>
          {completed ? 'Hecha' : 'Marcar como hecha'}
        </Text>
        {onMoveToToday ? <Button label="Hoy" variant="text" onPress={onMoveToToday} style={{ paddingHorizontal: spacing.sm }} /> : null}
        {onDelete ? <Button label="Borrar" variant="text" onPress={onDelete} style={{ paddingHorizontal: spacing.sm }} /> : null}
      </Row>
    </Column>
  );
}
