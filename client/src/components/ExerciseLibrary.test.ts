import { describe, expect, it } from "vitest";
import { filterExercises } from "./ExerciseLibrary";
import { exerciseCatalog } from "@/lib/plan";

describe("biblioteca de ejercicios", () => {
  it("incluye cada movimiento único del plan mensual", () => {
    expect(exerciseCatalog).toHaveLength(18);
    expect(new Set(exerciseCatalog.map(exercise => exercise.id)).size).toBe(exerciseCatalog.length);
  });

  it("busca nombres, zonas e instrucciones sin exigir tildes", () => {
    expect(filterExercises(exerciseCatalog, "elevacion").map(exercise => exercise.id)).toContain("calf-raise");
    expect(filterExercises(exerciseCatalog, "hombros").map(exercise => exercise.id)).toContain("wall-slide");
    expect(filterExercises(exerciseCatalog, "isométrica").map(exercise => exercise.id)).toContain("wall-sit");
    expect(filterExercises(exerciseCatalog, "talon hacia el suelo").map(exercise => exercise.id)).toContain("dead-bug");
  });

  it("usa GIFs del mismo host solo para movimientos que coinciden con la demostración", () => {
    const gifExercises = exerciseCatalog.filter(exercise => exercise.gifUrl);
    expect(gifExercises.map(exercise => exercise.id).sort()).toEqual(["bird-dog", "dead-bug", "squat"]);
    expect(gifExercises.every(exercise => exercise.gifUrl?.startsWith("https://gymmotion.com/assets/free-exercises/"))).toBe(true);
    expect(exerciseCatalog.find(exercise => exercise.id === "wall-pushup")?.gifUrl).toBeUndefined();
  });

  it("devuelve todas las rutinas ante búsqueda vacía y ninguna ante un término desconocido", () => {
    expect(filterExercises(exerciseCatalog, "")).toHaveLength(exerciseCatalog.length);
    expect(filterExercises(exerciseCatalog, "movimiento desconocido")).toHaveLength(0);
  });
});
