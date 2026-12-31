import type { ExerciseId } from "@/lib/plan";

export type Point3 = [number, number, number];
export type Pose = Record<string, Point3>;
export type MusclePart = "thigh" | "calf" | "arm" | "shoulder" | "chest" | "core" | "glute";

const musclePartsByExercise: Record<ExerciseId, readonly MusclePart[]> = {
  squat: ["thigh"],
  "wall-pushup": ["arm", "shoulder", "chest"],
  bridge: ["glute"],
  "bird-dog": ["core", "glute"],
  "dead-bug": ["core"],
  "calf-raise": ["calf"],
  "wall-slide": ["shoulder"],
  "hip-hinge": ["glute", "thigh"],
  "knee-pushup": ["chest", "arm", "shoulder"],
  "heel-slide": ["core"],
  "prone-w": ["shoulder"],
  "reverse-lunge": ["thigh", "glute"],
  "wall-sit": ["thigh"],
  "glute-bridge-march": ["glute", "core"],
  "side-plank-knees": ["core", "shoulder"],
  "prone-snow-angel": ["shoulder"],
  "wall-scapular": ["shoulder", "arm"],
  "march-in-place": ["thigh", "calf"],
};

export const musclesForExercise = (id: ExerciseId): readonly MusclePart[] => musclePartsByExercise[id];

export function mixPose(from: Pose, to: Pose, t: number): Pose {
  const eased = t * t * (3 - 2 * t);
  return Object.fromEntries(Object.entries(to).map(([key, target]) => {
    const start = from[key] ?? target;
    return [key, target.map((value, i) => start[i] + (value - start[i]) * eased) as Point3];
  }));
}
