import { describe, expect, it } from "vitest";
import { mixPose, musclesForExercise } from "./exerciseViewerMotion";

describe("exercise viewer motion and muscle highlighting", () => {
  it("interpolates smoothly between poses and reaches exact endpoints", () => {
    const from = { hip: [0, 0.5, 0] as [number, number, number] };
    const to = { hip: [1, 1.5, 0] as [number, number, number] };

    expect(mixPose(from, to, 0).hip).toEqual(from.hip);
    expect(mixPose(from, to, 0.5).hip).toEqual([0.5, 1, 0]);
    expect(mixPose(from, to, 1).hip).toEqual(to.hip);
  });

  it("assigns a visible target muscle region to every catalog exercise", () => {
    expect(musclesForExercise("squat")).toContain("thigh");
    expect(musclesForExercise("wall-pushup")).toEqual(expect.arrayContaining(["chest", "arm", "shoulder"]));
    expect(musclesForExercise("bridge")).toContain("glute");
    expect(musclesForExercise("bird-dog")).toContain("core");
    expect(musclesForExercise("dead-bug")).toContain("core");
    expect(musclesForExercise("calf-raise")).toContain("calf");
    expect(musclesForExercise("wall-slide")).toContain("shoulder");
    expect(musclesForExercise("hip-hinge")).toContain("glute");
    expect(musclesForExercise("knee-pushup")).toContain("chest");
    expect(musclesForExercise("heel-slide")).toContain("core");
    expect(musclesForExercise("prone-w")).toContain("shoulder");
  });
});
