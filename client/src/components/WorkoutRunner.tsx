import { useEffect, useMemo, useState } from "react";
import { Pause, Play, SkipForward, X } from "lucide-react";
import ExerciseViewer from "./ExerciseViewer";
import ExerciseDemoGif from "./ExerciseDemoGif";
import WorkoutPrimer from "./WorkoutPrimer";
import { type Exercise, type ExerciseId, type PersonId, type Workout } from "@/lib/plan";
import type { ExerciseResult, Feel } from "@/lib/storage";
import type { PersonVideoLinks } from "@/lib/videos";

export type DosedWorkout = Workout & { exercises: Array<Exercise & { sets?: number }> };
const label = (id: PersonId) => id === "sebastian" ? "Sebastián" : "Jerónimo";
const countLabel = (value: number, unit: Exercise["unit"]) => unit === "seg"
  ? `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`
  : String(value);

export default function WorkoutRunner({ person, workout, onFinish, onClose, embedded = false, videoLinks }: {
  person: PersonId;
  workout: DosedWorkout;
  onFinish: (feel: Feel, minutes: number, note: string, exerciseResults: ExerciseResult[]) => void;
  onClose: () => void;
  embedded?: boolean;
  videoLinks?: PersonVideoLinks;
}) {
  const [stage, setStage] = useState<"warmup" | "exercise" | "cooldown" | "complete">("warmup");
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [setNo, setSetNo] = useState(1);
  const [count, setCount] = useState(0);
  const [completedSets, setCompletedSets] = useState<Partial<Record<ExerciseId, number[]>>>({});
  const [step, setStep] = useState(0);
  const [rest, setRest] = useState(0);
  const [paused, setPaused] = useState(false);
  const [startedAt] = useState(Date.now());
  const [feel, setFeel] = useState<Feel>("adecuado");
  const [note, setNote] = useState("");
  const exercise = workout.exercises[exerciseIndex];
  const totalSets = exercise?.sets ?? 1;
  const complete = stage === "complete";

  const elapsed = useMemo(() => Math.max(1, Math.round((Date.now() - startedAt) / 60000)), [startedAt, complete]);
  const nextSetOrExercise = () => {
    if (!exercise) return;
    setCompletedSets(previous => ({ ...previous, [exercise.id]: [...(previous[exercise.id] ?? []), count] }));
    setRest(0);
    setCount(0);
    setStep(0);
    if (setNo < totalSets) setSetNo(setNo + 1);
    else {
      setSetNo(1);
      if (exerciseIndex >= workout.exercises.length - 1) setStage("cooldown");
      else setExerciseIndex(exerciseIndex + 1);
    }
  };

  useEffect(() => {
    if (rest <= 0 || paused) return;
    const timer = window.setTimeout(() => {
      if (rest <= 1) nextSetOrExercise();
      else setRest(rest - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [rest, paused, exerciseIndex, setNo, count, totalSets]);

  const finish = () => {
    const exerciseResults = workout.exercises.flatMap(item => {
      const setCounts = completedSets[item.id];
      return setCounts ? [{ exerciseId: item.id, name: item.name, unit: item.unit, target: item.reps, setCounts }] : [];
    });
    onFinish(feel, elapsed, note.trim(), exerciseResults);
  };

  if (stage === "warmup" || stage === "cooldown") {
    const kind = stage;
    const primer = <WorkoutPrimer person={person} kind={kind} link={videoLinks?.[kind]} embedded={embedded} onClose={onClose} onContinue={() => setStage(kind === "warmup" ? "exercise" : "complete")} />;
    return embedded ? primer : <div className="runner-overlay">{primer}</div>;
  }

  if (complete) {
    const completion = <section className={`runner-modal completion${embedded ? " runner-embedded" : ""}`}>
      {!embedded && <button className="icon-button close-runner" aria-label="Cerrar" onClick={onClose}><X size={18} /></button>}
      <span className="eyebrow">SESIÓN TERMINADA</span><h2>Buen trabajo, {label(person)}.</h2>
      <p>Registra cómo se sintió para que el siguiente paso sea razonable.</p>
      <div className="feel-row">{(["fácil", "adecuado", "difícil", "molestia"] as Feel[]).map(value => <button key={value} className={feel === value ? "feel-chip selected" : "feel-chip"} onClick={() => setFeel(value)}>{value}</button>)}</div>
      <label className="field-label">Nota opcional<input className="text-field" maxLength={120} value={note} onChange={event => setNote(event.target.value)} placeholder="Ej. la sentadilla me costó entenderla" /></label>
      {feel === "molestia" && <p className="stop-note">Si hubo dolor o malestar, cuéntaselo a un adulto y no repitas ese movimiento hasta revisarlo.</p>}
      <button className="button button-dark full-button" onClick={finish}>Guardar sesión</button>
    </section>;
    return embedded ? completion : <div className="runner-overlay">{completion}</div>;
  }

  const content = <section className={`runner-modal${embedded ? " runner-embedded" : ""}`}>
    <header className="runner-top"><div><span className="eyebrow">ENTRENAMIENTO · {label(person)}</span><h2>{workout.title}</h2></div>{!embedded && <button className="icon-button" aria-label="Salir de entrenamiento" onClick={onClose}><X size={20} /></button>}</header>
    <div className="runner-progress"><span>{exerciseIndex + 1} / {workout.exercises.length} ejercicios</span><span>Serie {setNo} / {totalSets}</span></div>
    <div className="progress-track"><i style={{ width: `${(exerciseIndex / workout.exercises.length) * 100}%` }} /></div>
    {rest > 0 ? <div className="rest-panel">
      <span className="eyebrow">DESCANSO · RESPIRA Y BEBE AGUA SI LO NECESITAS</span>
      <strong className="rest-clock">{String(Math.floor(rest / 60)).padStart(2, "0")}:{String(rest % 60).padStart(2, "0")}</strong>
      <p>El temporizador sigue aquí. No hace falta apurarse.</p>
      <div className="runner-actions"><button className="button button-quiet" onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Continuar" : "Pausar"}</button><button className="button button-dark" onClick={nextSetOrExercise}><SkipForward size={16} />Saltar descanso</button></div>
    </div> : <>
      <div className="exercise-title-line"><div><span className="eyebrow">{exercise.focus}</span><h3>{exercise.name}</h3></div><span className="dose-pill">Sugerencia: {exercise.reps} {exercise.unit} · {totalSets} {totalSets === 1 ? "serie" : "series"}</span></div>
      <ExerciseDemoGif exercise={exercise} compact />
      <div className="runner-view"><ExerciseViewer exercise={exercise.id} step={step} onStep={setStep} /></div>
      <div className="counter-card">
        <div className="counter-copy">
          <span className="eyebrow">{exercise.unit === "seg" ? "TIEMPO DE ESTA SERIE" : "REPETICIONES DE ESTA SERIE"}</span>
          <strong className="rep-count">{countLabel(count, exercise.unit)}<small> / {countLabel(exercise.reps, exercise.unit)} sugeridos</small></strong>
          <p className="counter-hint">La dosis es una referencia, no un límite ni algo que debas alcanzar. Puedes registrar más si la técnica sigue cómoda; no hace falta llegar al fallo.</p>
        </div>
        <div className="counter-actions">
          <button className="button button-quiet" onClick={() => setCount(value => Math.max(0, value - (exercise.unit === "seg" ? 5 : 1)))} disabled={count === 0}>{exercise.unit === "seg" ? "− 5 s" : "− 1"}</button>
          <button className="button button-lime" onClick={() => setCount(value => value + (exercise.unit === "seg" ? 5 : 1))}>{exercise.unit === "seg" ? "+ 5 segundos" : "+ 1 repetición"}</button>
        </div>
      </div>
      <div className="runner-actions">
        <button className="button button-quiet" onClick={() => setPaused(!paused)}>{paused ? <Play size={16} /> : <Pause size={16} />}{paused ? "Continuar" : "Pausar"}</button>
        <button className="button button-dark" onClick={() => setRest(exercise.rest)}>{setNo < totalSets ? "Terminar serie" : exerciseIndex === workout.exercises.length - 1 ? "Terminar ejercicio" : "Siguiente ejercicio"}<SkipForward size={16} /></button>
      </div>
      {paused && <div className="pause-overlay"><strong>Sesión en pausa</strong><button className="button button-dark" onClick={() => setPaused(false)}><Play size={16} />Continuar</button></div>}
    </>}
    <p className="safety-inline">Si algo duele, te mareas o te sientes mal: para y avisa a un adulto.</p>
  </section>;
  return embedded ? content : <div className="runner-overlay">{content}</div>;
}
