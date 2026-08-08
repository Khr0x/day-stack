export const colors = {
  background: '#0D0D12',
  surface: '#151A2B',
  surfaceElevated: '#1C2440',
  primary: '#2F6BFF',
  secondary: '#8B5CF6',
  cyan: '#4FD1FF',
  success: '#2ED67B',
  warning: '#F59E0B',
  text: '#F7F8FC',
  muted: '#8B92A3',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const radii = {
  input: 12,
  card: 24,
  sheet: 28,
  pill: 999,
} as const;

export const typeScale = {
  display: 32,
  heading: 24,
  body: 16,
  caption: 13,
} as const;

export const priorityColors = {
  high: { background: '#2F6BFF', chip: '#5B8CFF', text: '#FFFFFF' },
  medium: { background: '#392A6B', chip: '#8B5CF6', text: '#FFFFFF' },
  low: { background: '#151A2B', chip: '#263A5C', text: '#F7F8FC' },
} as const;
