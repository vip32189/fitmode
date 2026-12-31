import { useState } from "react";
import { Check, X } from "lucide-react";
import type { PersonId } from "@/lib/plan";
import type { ExerciseResult, Feel } from "@/lib/storage";
import WorkoutRunner, { type DosedWorkout } from "./WorkoutRunner";
import type { VideoPreferences } from "@/lib/storage";

export type TeamWorkout = { person: PersonId; workout: DosedWorkout };
const names: Record<PersonId, string> = { sebastian: "Sebastián", jeronimo: "Jerónimo" };

export default function TeamWorkoutRunner({ sessions, onFinish, onClose, videoLinks }: {
  sessions: TeamWorkout[];
  onFinish: (person: PersonId, feel: Feel, minutes: number, note: string, exerciseResults: ExerciseResult[]) => boolean;
  onClose: () => void;
  videoLinks?: VideoPreferences;
}) {
  const [saved, setSaved] = useState<PersonId[]>([]);
  return <div className="runner-overlay team-runner-overlay">
    <section className="runner-modal team-runner-shell">
      <header className="team-runner-header">
        <div><span className="eyebrow">ENTRENAMIENTO COMPARTIDO</span><h2>Entrenen juntos, cada uno a su ritmo.</h2><p>Rutinas, contadores y descansos individuales. Si hay fútbol intenso, Jerónimo puede descansar.</p></div>
        <button className="icon-button" aria-label="Cerrar entrenamiento compartido" onClick={onClose}><X size={18} /></button>
      </header>
      <div className="team-runner-grid">
        {sessions.map(session => <article className="team-runner-person" key={session.person}>
          {saved.includes(session.person)
            ? <div className="team-runner-saved"><span className="team-saved-icon"><Check size={18} /></span><span className="eyebrow">SESIÓN GUARDADA</span><h3>Buen trabajo, {names[session.person]}.</h3><p>El registro de esta rutina quedó en su progreso. El otro puede continuar a su propio ritmo.</p></div>
            : <WorkoutRunner
              person={session.person}
              workout={session.workout}
              videoLinks={videoLinks?.[session.person]}
              embedded
              onClose={onClose}
              onFinish={(feel, minutes, note, exerciseResults) => {
                if (onFinish(session.person, feel, minutes, note, exerciseResults)) {
                  setSaved(previous => [...previous, session.person]);
                }
              }}
            />}
        </article>)}
      </div>
    </section>
  </div>;
}
