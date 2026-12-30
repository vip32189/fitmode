export type PersonId = "sebastian" | "jeronimo";
export type ExerciseId = "squat" | "wall-pushup" | "bridge" | "bird-dog" | "dead-bug" | "calf-raise" | "wall-slide" | "hip-hinge" | "knee-pushup" | "heel-slide" | "prone-w";
export type Exercise = { id: ExerciseId; name: string; focus: string; reps: number; unit: "reps" | "seg"; rest: number; sets?: number; cues: string[] };
export type Workout = { id: "A" | "B" | "C"; title: string; exercises: Exercise[] };

const makeExercise = (id: ExerciseId, name: string, focus: string, reps: number, unit: "reps" | "seg", cues: string[]): Exercise => ({ id, name, focus, reps, unit, rest: 45, cues });
const squat = makeExercise("squat", "Sentadilla a una silla", "Piernas", 8, "reps", ["Párate frente a una silla firme, con los pies separados al ancho de las caderas.", "Lleva la cadera atrás y flexiona las rodillas como si fueras a sentarte.", "Toca el asiento con control y vuelve a ponerte de pie sin dejarte caer."]);
const push = makeExercise("wall-pushup", "Flexión contra la pared", "Pecho y brazos", 8, "reps", ["Ponte frente a una pared y apoya las manos a la altura del pecho, un poco más abiertas que los hombros.", "Da un pequeño paso atrás y mantén el cuerpo en línea, sin arquear la espalda.", "Acerca el pecho a la pared doblando los codos; empuja la pared para volver."]);
const bridge = makeExercise("bridge", "Puente de glúteos", "Cadera y tronco", 8, "reps", ["Acuéstate boca arriba con las rodillas dobladas y los pies apoyados.", "Aprieta suavemente los glúteos y eleva la cadera hasta formar una línea cómoda entre hombros y rodillas.", "Baja despacio hasta apoyar la cadera; no fuerces la espalda."]);
const bird = makeExercise("bird-dog", "Bird-dog (brazo y pierna opuestos)", "Equilibrio y tronco", 6, "reps", ["Ponte en cuatro apoyos: manos debajo de hombros y rodillas debajo de caderas.", "Extiende despacio un brazo y la pierna contraria, sin girar la cadera.", "Vuelve al centro con control y cambia de lado."]);
const dead = makeExercise("dead-bug", "Dead bug (talón alternado)", "Control del tronco", 6, "reps", ["Acuéstate boca arriba y dobla las rodillas; deja la espalda en una posición cómoda.", "Baja lentamente un talón hacia el suelo mientras mantienes quieto el tronco.", "Vuelve y alterna. Hazlo más pequeño si la espalda se arquea."]);
const calf = makeExercise("calf-raise", "Elevación de talones", "Pantorrillas y equilibrio", 10, "reps", ["Ponte de pie junto a una pared para tocarla si necesitas equilibrio.", "Sube despacio sobre la parte delantera de los pies.", "Baja los talones con control hasta el suelo."]);
const slide = makeExercise("wall-slide", "Deslizamiento de brazos en pared", "Hombros y postura", 8, "reps", ["Apoya la espalda cerca de la pared y coloca los brazos doblados en forma de W.", "Desliza los brazos hacia arriba solo hasta donde sea cómodo, sin encoger los hombros.", "Regresa despacio a la forma de W."]);
const hinge = makeExercise("hip-hinge", "Bisagra de cadera", "Glúteos y parte posterior de las piernas", 8, "reps", ["Ponte de pie con rodillas suaves y manos en las caderas.", "Lleva la cadera hacia atrás mientras inclinas un poco el tronco, con espalda larga.", "Empuja el suelo y vuelve a estar de pie; no arquees la zona lumbar."]);
const kneePush = makeExercise("knee-pushup", "Flexión con apoyo de rodillas", "Pecho y brazos", 6, "reps", ["Apoya manos un poco más anchas que los hombros y rodillas sobre una superficie cómoda.", "Mantén cabeza, tronco y caderas alineados desde las rodillas.", "Dobla los codos para acercar el pecho al suelo y empuja para volver sin hundir la espalda."]);
const proneW = makeExercise("prone-w", "Elevación suave en W boca abajo", "Espalda alta y hombros", 6, "reps", ["Acuéstate boca abajo sobre una superficie cómoda; frente mirando al suelo.", "Dobla los codos en forma de W y junta suavemente los omóplatos, sin levantar el pecho ni arquear la espalda.", "Suelta y vuelve a apoyar los brazos. Es un ejercicio ligero de control, no sustituye una tracción progresiva."]);
const heelSlide = makeExercise("heel-slide", "Deslizamiento de talón", "Tronco y control de cadera", 6, "reps", ["Acuéstate boca arriba con rodillas dobladas y pies apoyados.", "Desliza un talón lentamente hacia delante sin girar la pelvis ni arquear la espalda.", "Vuelve con control y alterna; acorta el recorrido si pierdes la postura."]);

export const workouts: Workout[] = [
  { id: "A", title: "Base de cuerpo completo", exercises: [squat, push, bridge, proneW, bird] },
  { id: "B", title: "Control y cuerpo completo", exercises: [squat, push, hinge, proneW, dead, calf, slide] },
  { id: "C", title: "Fuerza de cuerpo completo", exercises: [squat, kneePush, bridge, hinge, proneW, heelSlide] },
];

export const exerciseCatalog: Exercise[] = Array.from(
  new Map(workouts.flatMap(workout => workout.exercises.map(exercise => [exercise.id, exercise] as const))).values(),
);

export const weekdayWorkout: Record<number, Workout["id"]> = { 1: "A", 3: "B", 5: "C" };
export function workoutFor(date: Date): Workout | null {
  const id = weekdayWorkout[date.getDay()];
  return id ? workouts.find(w => w.id === id) ?? null : null;
}
export function isoDate(date: Date): string {
  const y = date.getFullYear(); const m = String(date.getMonth() + 1).padStart(2, "0"); const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
export function dayOffset(start: string, current: Date): number {
  const a = new Date(`${start}T12:00:00`); const b = new Date(current.getFullYear(), current.getMonth(), current.getDate(), 12);
  return Math.floor((b.getTime() - a.getTime()) / 86400000);
}
export function phaseFor(start: string, current: Date): number {
  const offset = dayOffset(start, current);
  return offset < 14 ? 1 : offset < 30 ? 2 : 3;
}
export function doseFor(person: PersonId, phase: number, exercise: Exercise, latestFeel?: string, sessionDate?: string, today = new Date()): Exercise {
  // La fase solo impide acelerar el plan: progresar requiere una sesión reciente y cómoda/adecuada.
  const ageDays = sessionDate ? Math.floor((Date.parse(`${isoDate(today)}T12:00:00`) - Date.parse(`${sessionDate}T12:00:00`)) / 86400000) : Infinity;
  const canProgress = phase >= 2 && (latestFeel === "fácil" || latestFeel === "adecuado") && ageDays >= 0 && ageDays <= 10;
  const reps = exercise.reps + (canProgress && exercise.unit === "reps" && exercise.reps < 10 ? 1 : 0);
  const sets = canProgress ? 2 : 1;
  const personNote = person === "jeronimo" ? "Si hoy hay fútbol, cuenta como actividad: omite fuerza y recupera. No acumules sesiones perdidas." : "Aprende la técnica sin prisa; no hace falta llegar al fallo.";
  return { ...exercise, reps, cues: [...exercise.cues, personNote], rest: 60, sets };
}
export function monthDays(start: string, count = 30): Date[] {
  const base = new Date(`${start}T12:00:00`);
  return Array.from({ length: count }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });
}
export function greetingDate(date: Date): string {
  return new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long" }).format(date);
}
