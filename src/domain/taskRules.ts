export function localDay(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function assertDailyCapacity(currentCount: number, maximum: number): void {
  if (currentCount >= maximum) {
    throw new Error(`Hoy ya tiene el máximo de ${maximum} tareas.`);
  }
}

export function completedStatus(complete: boolean): 'today' | 'completed' {
  return complete ? 'completed' : 'today';
}
