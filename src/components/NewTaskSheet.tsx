import { BottomSheet, ScrollView } from '@expo/ui';
import { useSQLiteContext } from 'expo-sqlite';

import { createTask } from '@/database/taskRepository';
import type { TaskInput } from '@/types/task';
import { TaskForm } from './TaskForm';

export type NewTaskSheetProps = {
  isPresented: boolean;
  onDismiss: () => void;
  onSaved: () => Promise<void>;
};

export function NewTaskSheet({ isPresented, onDismiss, onSaved }: NewTaskSheetProps) {
  const db = useSQLiteContext();

  const submit = async (values: TaskInput) => {
    await createTask(db, values);
    await onSaved();
    onDismiss();
  };

  return (
    <BottomSheet
      isPresented={isPresented}
      onDismiss={onDismiss}
      snapPoints={['half', 'full']}
      showDragIndicator
      testID="new-task-sheet"
    >
      {isPresented ? (
        <ScrollView>
          <TaskForm submitLabel="Guardar en Inbox" onSubmit={submit} />
        </ScrollView>
      ) : null}
    </BottomSheet>
  );
}
