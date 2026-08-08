# DayStack

## Idea

**DayStack** es una app offline para organizar el día en bloques simples:

**Pendiente → Hoy → Hecho**

No intenta competir con Todoist. La idea es que el usuario abra la app, capture rápidamente cosas que tiene que hacer, seleccione máximo 5 para hoy y vaya completándolas.

Todo funciona **100% local**.

---

## Objetivo

Reducir una lista enorme de pendientes a una pregunta sencilla:

> **¿Qué 5 cosas voy a terminar hoy?**

El diferenciador sería mantener la app deliberadamente limitada.

---

## Theme

Estilo **minimalista / productivity / dark-first**.

```text
Background    #0D0D0F
Surface       #18181B
Primary       #8B5CF6
Success       #22C55E
Warning       #F59E0B
Text          #FAFAFA
Muted         #71717A
```

Visualmente:

```text
DAYSTACK

Sábado, 8 Agosto

Tu día
────────────────────

3 / 5 completadas

✓ Comprar despensa
✓ Enviar reporte
✓ Hacer ejercicio
○ Leer 20 min
○ Revisar presupuesto

        + Agregar tarea
```

---

# Módulos

## 1. Hoy

Pantalla principal.

Muestra las tareas seleccionadas para el día.

Funciones:

- completar tarea
- desmarcar tarea
- editar tarea
- eliminar tarea
- reordenar
- agregar tarea
- indicador `3 / 5`

---

## 2. Inbox

Lugar donde guardar cosas que quieres hacer después.

```text
INBOX

○ Comprar nuevo teclado
○ Revisar seguro del coche
○ Leer Atomic Habits
○ Limpiar escritorio
```

Desde aquí puedes:

```text
Tarea
 ↓
Mover a Hoy
 ↓
Hoy
```

---

## 3. Nueva tarea

Bottom sheet o modal.

```text
Nueva tarea

Título
[________________]

Prioridad

[ Baja ] [ Media ] [ Alta ]

[ Guardar ]
```

Nada más.

Evitaría categorías, subtareas, fechas límite, tags, recordatorios, etc. para que el proyecto siga siendo realizable en un día.

---

## 4. Historial

Una vista sencilla por día.

```text
HISTORIAL

8 Ago
████████░░ 4/5

7 Ago
██████░░░░ 3/5

6 Ago
██████████ 5/5
```

Al tocar un día:

```text
8 Agosto

✓ Comprar comida
✓ Gym
✓ Terminar feature
✓ Llamar a Juan
○ Leer
```

Esto hace que el proyecto parezca mucho más completo sin añadir demasiada complejidad.

---

## 5. Estadísticas

Solo estadísticas calculadas desde SQLite.

```text
ESTADÍSTICAS

🔥 Racha
4 días

✓ Completadas
38

📅 Últimos 7 días
21 / 29 tareas

Promedio diario
4.2
```

No necesitas backend ni analytics.

---

## 6. Settings

Muy pequeño.

```text
Configuración

Tema
○ Sistema
○ Claro
● Oscuro

Máximo de tareas diarias
[ 5 ]

[Borrar todos los datos]
```

---

# Flujos

## Flujo principal

```text
Abrir app
   ↓
Hoy
   ↓
¿Tengo tareas?
   ↓
Agregar tarea
   ↓
Nueva tarea
   ↓
Guardar
   ↓
Hoy
   ↓
Completar
   ↓
Historial
```

## Segundo flujo

```text
Inbox
 ↓
Seleccionar tarea
 ↓
"Mover a Hoy"
 ↓
Hoy
 ↓
Completar
```

## Flujo de nuevo día

```text
Abrir aplicación
 ↓
Detectar nuevo día
 ↓
Crear registro DailySession
 ↓
Hoy comienza vacío
```

---

# Base de datos local

Usaría **SQLite**.

Con Expo:

```bash
expo-sqlite
```

Una estructura muy pequeña.

## Tabla `tasks`

```sql
CREATE TABLE tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  priority INTEGER DEFAULT 1,
  status TEXT DEFAULT 'inbox',
  created_at TEXT NOT NULL,
  completed_at TEXT,
  day TEXT
);
```

Estados:

```ts
type TaskStatus =
  | "inbox"
  | "today"
  | "completed";
```

Con esto prácticamente puedes construir toda la app.

Por ejemplo:

```text
status = inbox
day = null

         ↓ mover a hoy

status = today
day = 2026-08-08

         ↓ completar

status = completed
completed_at = ...
```

---

# Navegación

Usaría bottom tabs:

```text
┌────────┬────────┬──────────┬─────────┐
│  Hoy   │ Inbox  │ Historial│ Ajustes │
└────────┴────────┴──────────┴─────────┘
```

Y un Stack superior:

```text
RootStack

├── Tabs
│   ├── Today
│   ├── Inbox
│   ├── History
│   └── Settings
│
├── TaskCreateModal
├── TaskEditModal
└── DayDetail
```

---

# Stack técnico

Para terminarlo realmente en un día:

```text
React Native
Expo
TypeScript
Expo Router
Expo SQLite
Zustand
React Hook Form
Zod
NativeWind
Lucide React Native
```

Arquitectura:

```text
Expo
 │
 ├── Expo Router
 │
 ├── SQLite
 │
 └── React Native

Zustand
 │
 └── UI state

SQLite
 │
 └── Persistent state
```

Evitaría Redux, Firebase, Supabase, Prisma y cualquier API.

---

# Estructura del proyecto

```text
src/
│
├── app/
│   ├── _layout.tsx
│   │
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── inbox.tsx
│   │   ├── history.tsx
│   │   └── settings.tsx
│   │
│   ├── task/
│   │   └── [id].tsx
│   │
│   └── day/
│       └── [date].tsx
│
├── components/
│   ├── TaskItem.tsx
│   ├── TaskList.tsx
│   ├── ProgressCard.tsx
│   ├── EmptyState.tsx
│   └── PriorityBadge.tsx
│
├── database/
│   ├── database.ts
│   ├── migrations.ts
│   └── taskRepository.ts
│
├── stores/
│   └── taskStore.ts
│
├── hooks/
│   ├── useTasks.ts
│   └── useToday.ts
│
├── types/
│   └── task.ts
│
└── utils/
    └── dates.ts
```

---

# Scope para hacerlo en 1 día

## MVP obligatorio

1. Crear tarea.
2. Inbox.
3. Mover tarea a Hoy.
4. Máximo 5 tareas hoy.
5. Completar/descompletar.
6. SQLite.
7. Historial.
8. Dark theme.

## Extras si sobra tiempo

- Estadísticas
- Reorder con drag
- Animaciones
- Light theme
- Haptics

---

# Resultado esperado

Con este scope puedes terminar algo que no parece una demo técnica: tiene **CRUD, navegación, persistencia local, estado, reglas de negocio, historial y estadísticas**, pero sigue siendo suficientemente pequeño para construirlo en una jornada.
