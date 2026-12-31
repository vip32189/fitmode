import { useState } from "react";
import type { Exercise } from "@/lib/plan";

export default function ExerciseDemoGif({ exercise, compact = false }: { exercise: Pick<Exercise, "gifUrl" | "gifAlt">; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!exercise.gifUrl || failed) return null;
  return (
    <figure className={`exercise-gif${compact ? " compact" : ""}`}>
      <img src={exercise.gifUrl} alt={exercise.gifAlt ?? "Demostración animada del ejercicio"} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <figcaption>GIF demostrativo · <a href="https://gymmotion.com/free-animations/" target="_blank" rel="noreferrer">Gym Motion</a>. También puedes abrir la guía 3D paso a paso.</figcaption>
    </figure>
  );
}
