import { describe, expect, it } from "vitest";
import { doseFor, exerciseCatalog, workouts } from "./plan";
const squat = exerciseCatalog.find(x => x.id === "squat")!;
describe("novice monthly plan", () => {
  it("keeps every routine full body and separated across the week", () => {
    expect(workouts).toHaveLength(3);
    for (const w of workouts) { expect(w.exercises.some(x => x.id === "squat" || x.id === "hip-hinge" || x.id === "bridge")).toBe(true); expect(w.exercises.some(x => x.id === "wall-pushup" || x.id === "knee-pushup")).toBe(true); expect(w.exercises.some(x => x.id === "prone-w")).toBe(true); }
  });
  it("does not progress by phase alone, after a hard/painful session, or on stale feedback", () => { const today = new Date(2026, 5, 20); for (const [feel, date] of [["fácil", undefined], ["difícil", "2026-06-18"], ["molestia", "2026-06-18"], ["adecuado", "2026-06-01"]] as const) expect(doseFor("sebastian", 2, squat, feel, date, today).sets).toBe(1); });
  it("adds only a small progression following recent easy/adequate feedback", () => { const today = new Date(2026, 5, 20); const progressed = doseFor("sebastian", 2, squat, "adecuado", "2026-06-18", today); expect(progressed.sets).toBe(2); expect(progressed.reps).toBe(squat.reps + 1); });
});
