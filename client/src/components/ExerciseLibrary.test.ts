import { describe, expect, it } from "vitest";
import { filterExercises } from "./ExerciseLibrary";
import { exerciseCatalog } from "@/lib/plan";

describe("exercise library", () => {
  it("includes every unique movement from the workout plans", () => {
    expect(exerciseCatalog).toHaveLength(11);
    expect(new Set(exerciseCatalog.map(exercise => exercise.id)).size).toBe(exerciseCatalog.length);
  });

  it("searches names, focus areas, and instructions without requiring accents", () => {
    expect(filterExercises(exerciseCatalog, "elevacion").map(exercise => exercise.id)).toContain("calf-raise");
    expect(filterExercises(exerciseCatalog, "hombros").map(exercise => exercise.id)).toContain("wall-slide");
    expect(filterExercises(exerciseCatalog, "talon hacia el suelo").map(exercise => exercise.id)).toContain("dead-bug");
  });

  it("returns all exercises for an empty query and none for an unknown term", () => {
    expect(filterExercises(exerciseCatalog, "")).toHaveLength(exerciseCatalog.length);
    expect(filterExercises(exerciseCatalog, "movimiento desconocido")).toHaveLength(0);
  });
});
