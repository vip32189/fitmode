import { useEffect, useMemo, useState } from "react";
import { Pause, Play, SkipForward, X } from "lucide-react";
import ExerciseViewer from "./ExerciseViewer";
import { type Exercise, type PersonId, type Workout } from "@/lib/plan";
import type { Feel } from "@/lib/storage";

export type DosedWorkout = Workout & { exercises: Array<Exercise & { sets?: number }> };
const label = (id: PersonId) => id === "sebastian" ? "Sebastián" : "Jerónimo";
export default function WorkoutRunner({ person, workout, onFinish, onClose }: { person: PersonId; workout: DosedWorkout; onFinish: (feel: Feel, minutes: number, note: string) => void; onClose: () => void }) {
  const [exerciseIndex, setExerciseIndex] = useState(0); const [setNo, setSetNo] = useState(1); const [count, setCount] = useState(0); const [step, setStep] = useState(0);
  const [rest, setRest] = useState(0); const [paused, setPaused] = useState(false); const [startedAt] = useState(Date.now()); const [feel, setFeel] = useState<Feel>("adecuado"); const [note, setNote] = useState("");
  const exercise = workout.exercises[exerciseIndex]; const totalSets = exercise.sets ?? 1; const complete = exerciseIndex >= workout.exercises.length;
  useEffect(() => { if (rest <= 0 || paused) return; const t = window.setInterval(() => setRest(x => Math.max(0, x - 1)), 1000); return () => window.clearInterval(t); }, [rest, paused]);
  const elapsed = useMemo(() => Math.max(1, Math.round((Date.now() - startedAt) / 60000)), [startedAt, complete]);
  const nextSetOrExercise = () => { setRest(0); setCount(0); setStep(0); if (setNo < totalSets) setSetNo(setNo + 1); else { setExerciseIndex(exerciseIndex + 1); setSetNo(1); } };
  const finish = () => onFinish(feel, elapsed, note.trim());
  if (complete) return <div className="runner-overlay"><section className="runner-modal completion"><button className="icon-button close-runner" aria-label="Cerrar" onClick={onClose}><X size={18} /></button><span className="eyebrow">SESIÓN TERMINADA</span><h2>Buen trabajo, {label(person)}.</h2><p>Registra cómo se sintió para que el siguiente paso sea razonable.</p><div className="feel-row">{(["fácil", "adecuado", "difícil", "molestia"] as Feel[]).map(x => <button key={x} className={feel === x ? "feel-chip selected" : "feel-chip"} onClick={() => setFeel(x)}>{x}</button>)}</div><label className="field-label">Nota opcional<input className="text-field" maxLength={120} value={note} onChange={e => setNote(e.target.value)} placeholder="Ej. la sentadilla me costó entenderla" /></label>{feel === "molestia" && <p className="stop-note">Si hubo dolor o malestar, cuéntaselo a un adulto y no repitas ese movimiento hasta revisarlo.</p>}<button className="button button-dark full-button" onClick={finish}>Guardar sesión</button></section></div>;
  return <div className="runner-overlay"><section className="runner-modal">
    <header className="runner-top"><div><span className="eyebrow">ENTRENAMIENTO · {label(person)}</span><h2>{workout.title}</h2></div><button className="icon-button" aria-label="Salir de entrenamiento" onClick={onClose}><X size={20} /></button></header>
    <div className="runner-progress"><span>{exerciseIndex + 1} / {workout.exercises.length} ejercicios</span><span>Serie {setNo} / {totalSets}</span></div><div className="progress-track"><i style={{ width: `${(exerciseIndex / workout.exercises.length) * 100}%` }} /></div>
    {rest > 0 ? <div className="rest-panel"><span className="eyebrow">DESCANSO · RESPIRA Y BEBE AGUA SI LO NECESITAS</span><strong className="rest-clock">{String(Math.floor(rest / 60)).padStart(2, "0")}:{String(rest % 60).padStart(2, "0")}</strong><p>El temporizador sigue aquí. No hace falta apurarse.</p><div className="runner-actions"><button className="button button-quiet" onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Continuar" : "Pausar"}</button><button className="button button-dark" onClick={nextSetOrExercise}><SkipForward size={16} />Saltar descanso</button></div></div> : <>
      <div className="exercise-title-line"><div><span className="eyebrow">{exercise.focus}</span><h3>{exercise.name}</h3></div><span className="dose-pill">{exercise.reps} {exercise.unit} · {totalSets} {totalSets === 1 ? "serie" : "series"}</span></div>
      <div className="runner-view"><ExerciseViewer exercise={exercise.id} step={step} onStep={setStep} /></div>
      <div className="counter-card"><div><span className="eyebrow">REPETICIONES DE ESTA SERIE</span><strong className="rep-count">{count}<small> / {exercise.reps}</small></strong></div><div className="counter-actions"><button className="button button-quiet" onClick={() => setCount(Math.max(0, count - 1))} disabled={count === 0}>− 1</button><button className="button button-lime" onClick={() => setCount(Math.min(exercise.reps, count + 1))} disabled={count >= exercise.reps}>+ 1 repetición</button></div></div>
      <div className="runner-actions"><button className="button button-quiet" onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Continuar" : "Pausar"}</button><button className="button button-dark" disabled={count < exercise.reps} onClick={() => setRest(exercise.rest)}>{setNo < totalSets ? "Terminar serie" : exerciseIndex === workout.exercises.length - 1 ? "Terminar ejercicio" : "Siguiente ejercicio"}<SkipForward size={16} /></button></div>
      {paused && <div className="pause-overlay"><strong>Sesión en pausa</strong><button className="button button-dark" onClick={() => setPaused(false)}><Play size={16} />Continuar</button></div>}
    </>}
    <p className="safety-inline">Si algo duele, te mareas o te sientes mal: para y avisa a un adulto.</p>
  </section></div>;
}
