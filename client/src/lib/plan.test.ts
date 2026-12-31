import { describe, expect, it } from "vitest";
import { doseFor, exerciseCatalog, monthDays, phaseFor, workoutFor, workouts } from "./plan";

const squat = exerciseCatalog.find(x => x.id === "squat")!;
const day = (date: string) => new Date(`${date}T12:00:00`);
const daysAfter = (start: string, offset: number) => { const result = day(start); result.setDate(result.getDate() + offset); return result; };

describe("plan mensual juvenil", () => {
  it("construye cuatro semanas distintas con frecuencia individual basada en el documento", () => {
    expect(workouts).toHaveLength(20); // 12 sesiones para Sebastián y 8 para Jerónimo.
    expect(workouts.filter(w => w.id.startsWith("S-"))).toHaveLength(12);
    expect(workouts.filter(w => w.id.startsWith("J-"))).toHaveLength(8);
    const sebastianWeeks = [0, 1, 2, 3].map(week => workoutFor(day(`2026-01-${String(5 + week * 7).padStart(2, "0")}`), "sebastian", "2026-01-05")!);
    expect(sebastianWeeks.map(w => w.week)).toEqual([1, 2, 3, 4]);
    expect(new Set(sebastianWeeks.map(w => w.focus)).size).toBe(4);
    expect(new Set(sebastianWeeks.map(w => w.exercises.map(e => e.id).join(","))).size).toBe(4);
    const combinations = workouts.map(w => w.exercises.map(e => e.id).sort().join(","));
    expect(new Set(combinations).size).toBe(20);
  });

  it("programa lunes/miércoles/viernes para Sebastián y comparte lunes/viernes con Jerónimo", () => {
    const start = "2026-01-05";
    expect(workoutFor(day("2026-01-05"), "sebastian", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-07"), "sebastian", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-09"), "sebastian", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-06"), "sebastian", start)).toBeNull();
    expect(workoutFor(day("2026-01-05"), "jeronimo", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-09"), "jeronimo", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-05"), "sebastian", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-09"), "sebastian", start)).not.toBeNull();
    expect(workoutFor(day("2026-01-06"), "jeronimo", start)).toBeNull();
    expect(workoutFor(day("2026-01-07"), "jeronimo", start)).toBeNull();
  });

  it("deja como recuperación los dos días extra y no repite sesiones fuera de cuatro semanas", () => {
    for (const start of ["2026-01-05", "2026-12-30", "2026-01-04"]) {
      const days = monthDays(start);
      const sebastian = days.flatMap(date => { const workout = workoutFor(date, "sebastian", start); return workout ? [workout] : []; });
      const jeronimo = days.flatMap(date => { const workout = workoutFor(date, "jeronimo", start); return workout ? [workout] : []; });
      expect(sebastian).toHaveLength(12);
      expect(jeronimo).toHaveLength(8);
      expect(workoutFor(days[28], "sebastian", start)).toBeNull();
      expect(workoutFor(days[29], "jeronimo", start)).toBeNull();
      const beforeStart = new Date(days[0]);
      beforeStart.setDate(beforeStart.getDate() - 1);
      expect(workoutFor(beforeStart, "sebastian", start)).toBeNull();
    }
  });

  it("mantiene variedad y full body sin anclajes improvisados", () => {
    for (const workout of workouts) {
      expect(workout.exercises).toHaveLength(5);
      expect(workout.exercises.some(x => ["squat", "wall-sit", "reverse-lunge", "hip-hinge", "calf-raise"].includes(x.id))).toBe(true);
      expect(workout.exercises.some(x => ["wall-pushup", "knee-pushup", "wall-scapular"].includes(x.id))).toBe(true);
      expect(workout.exercises.some(x => ["dead-bug", "bird-dog", "heel-slide", "side-plank-knees", "glute-bridge-march"].includes(x.id))).toBe(true);
      expect(workout.exercises.some(x => ["prone-w", "wall-slide", "prone-snow-angel", "wall-scapular"].includes(x.id))).toBe(true);
      expect(workout.exercises.every(x => !x.name.toLowerCase().includes("remo"))).toBe(true);
    }
  });

  it("da rutinas distintas a los hermanos lunes/viernes y comparte como máximo dos ejercicios", () => {
    const start = "2026-01-05";
    for (let week = 0; week < 4; week++) for (const offset of [0, 4]) {
      const date = daysAfter(start, week * 7 + offset);
      const seb = workoutFor(date, "sebastian", start)!;
      const jer = workoutFor(date, "jeronimo", start)!;
      expect(seb.id).not.toBe(jer.id);
      const shared = seb.exercises.filter(exercise => jer.exercises.some(other => other.id === exercise.id));
      expect(shared.length).toBeLessThanOrEqual(2);
    }
  });

  it("clasifica las semanas del plan como cuatro bloques de siete días", () => {
    expect([0, 6, 7, 13, 14, 20, 21, 29].map(offset => phaseFor("2026-01-05", daysAfter("2026-01-05", offset)))).toEqual([1, 1, 2, 2, 3, 3, 4, 4]);
  });

  it("no progresa por semana sola, tras una sesión difícil/molesta o con feedback antiguo", () => {
    const today = new Date(2026, 5, 20);
    for (const [feel, date] of [["fácil", undefined], ["difícil", "2026-06-18"], ["molestia", "2026-06-18"], ["adecuado", "2026-06-01"]] as const) {
      expect(doseFor("sebastian", 2, squat, feel, date, today).sets).toBe(1);
    }
  });

  it("solo añade una progresión pequeña después de feedback reciente fácil/adecuado", () => {
    const today = new Date(2026, 5, 20);
    const progressed = doseFor("sebastian", 2, squat, "adecuado", "2026-06-18", today);
    expect(progressed.sets).toBe(2);
    expect(progressed.reps).toBe(squat.reps + 1);
  });
});
