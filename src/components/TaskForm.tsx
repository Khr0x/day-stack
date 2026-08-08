import { Button, Column, Row, Text, TextInput } from '@expo/ui';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { taskSchema } from '@/domain/taskSchema';
import { colors, radii, spacing, typeScale } from '@/theme/colors';
import type { TaskInput, TaskPriority } from '@/types/task';

export type TaskFormProps = {
  initialValues?: TaskInput;
  submitLabel: string;
  onSubmit: (values: TaskInput) => Promise<void>;
  onDelete?: () => Promise<void>;
};

const priorityOptions: Array<{ value: TaskPriority; label: string }> = [
  { value: 0, label: 'Baja' },
  { value: 1, label: 'Media' },
  { value: 2, label: 'Alta' },
];

export function TaskForm({ initialValues, submitLabel, onSubmit, onDelete }: TaskFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [priority, setPriority] = useState<TaskPriority>(initialValues?.priority ?? 1);
  const [submitError, setSubmitError] = useState('');
  const { handleSubmit, setValue, formState } = useForm<TaskInput>({
    resolver: zodResolver(taskSchema),
    mode: 'onChange',
    defaultValues: { title, priority },
  });

  const submit = async (values: TaskInput) => {
    setSubmitError('');
    try {
      await onSubmit(values);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo guardar la tarea.');
    }
  };

  const remove = async () => {
    if (!onDelete) return;
    setSubmitError('');
    try {
      await onDelete();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'No se pudo eliminar la tarea.');
    }
  };

  const isEditing = Boolean(initialValues);

  return (
    <Column spacing={spacing.lg} style={{ padding: spacing.xl }}>
      <Column spacing={spacing.xs}>
        <Text textStyle={{ color: colors.primary, fontSize: typeScale.caption, fontWeight: 'bold', letterSpacing: 2 }}>
          {isEditing ? 'EDITA TU STACK' : 'NUEVO EN TU STACK'}
        </Text>
        <Text textStyle={{ color: colors.text, fontSize: typeScale.heading, fontWeight: 'bold' }}>
          {isEditing ? 'Ajusta el siguiente paso' : '¿Qué vas a subir hoy?'}
        </Text>
        <Text textStyle={{ color: colors.muted, fontSize: typeScale.body }}>
          {isEditing ? 'Mantén el impulso con una tarea clara.' : 'Una cosa clara. Un siguiente paso.'}
        </Text>
      </Column>

      <TextInput
        autoFocus={!isEditing}
        defaultValue={title}
        placeholder="Escribe una tarea..."
        onChangeText={(value) => {
          setTitle(value);
          setValue('title', value, { shouldValidate: true, shouldDirty: true });
        }}
        maxLength={200}
        style={{ backgroundColor: colors.surface, borderRadius: radii.input, padding: spacing.lg, height: 56 }}
        testID="task-title"
      />

      <Column spacing={spacing.sm}>
        <Text textStyle={{ color: colors.muted, fontSize: typeScale.caption, fontWeight: 'bold' }}>PRIORIDAD</Text>
        <Row spacing={spacing.sm}>
          {priorityOptions.map((option) => {
            const selected = priority === option.value;
            return (
              <Button
                key={option.value}
                label={option.label}
                variant={selected ? 'filled' : 'outlined'}
                onPress={() => {
                  setPriority(option.value);
                  setValue('priority', option.value, { shouldValidate: true, shouldDirty: true });
                }}
                testID={`priority-${option.label.toLowerCase()}`}
              />
            );
          })}
        </Row>
      </Column>

      {formState.errors.title ? (
        <Text textStyle={{ color: colors.warning, fontSize: typeScale.caption }}>{formState.errors.title.message}</Text>
      ) : null}
      {submitError ? <Text textStyle={{ color: colors.warning, fontSize: typeScale.caption }}>{submitError}</Text> : null}

      <Button
        label={submitLabel}
        onPress={() => void handleSubmit(submit)()}
        disabled={!title.trim() || formState.isSubmitting}
        testID="task-submit"
      />
      {onDelete ? (
        <Button label="Eliminar tarea" variant="text" onPress={() => void remove()} />
      ) : null}
    </Column>
  );
}
