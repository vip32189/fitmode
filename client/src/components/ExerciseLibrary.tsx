import { useMemo, useState } from "react";
import { Play, Search, X } from "lucide-react";
import { exerciseCatalog, type Exercise } from "@/lib/plan";
import ExerciseDemoGif from "./ExerciseDemoGif";

type ExerciseLibraryProps = {
  onOpenGuide: (exercise: Exercise) => void;
};

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function filterExercises(exercises: readonly Exercise[], query: string): Exercise[] {
  const term = normalize(query.trim());
  if (!term) return [...exercises];

  return exercises.filter(exercise => {
    const searchableText = [exercise.id, exercise.name, exercise.focus, ...exercise.cues].join(" ");
    return normalize(searchableText).includes(term);
  });
}

export default function ExerciseLibrary({ onOpenGuide }: ExerciseLibraryProps) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => filterExercises(exerciseCatalog, query), [query]);

  return (
    <section className="page-section exercise-library">
      <div className="section-heading">
        <div>
          <span className="eyebrow">BIBLIOTECA DE MOVIMIENTOS</span>
          <h1>Ejercicios</h1>
          <p>Busca un movimiento o una zona y repasa cada paso antes de empezar.</p>
        </div>
        <span className="exercise-library-count" aria-live="polite">
          {results.length} de {exerciseCatalog.length} ejercicios
        </span>
      </div>

      <label className="exercise-search">
        <Search size={18} aria-hidden="true" />
        <span className="visually-hidden">Buscar ejercicios por nombre, zona o instrucción</span>
        <input
          type="search"
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Nombre, zona o instrucción…"
          aria-label="Buscar ejercicios por nombre, zona o instrucción"
        />
        {query && (
          <button type="button" className="exercise-search-clear" onClick={() => setQuery("")} aria-label="Limpiar búsqueda">
            <X size={16} />
          </button>
        )}
      </label>

      {results.length > 0 ? (
        <div className="exercise-catalog-grid" aria-label="Lista de ejercicios">
          {results.map((exercise, index) => (
            <article className="exercise-catalog-card" key={exercise.id}>
              <div className="exercise-catalog-heading">
                <div className="exercise-catalog-title">
                  <span className="exercise-catalog-index">{String(index + 1).padStart(2, "0")}</span>
                  <h2>{exercise.name}</h2>
                </div>
                <span className="exercise-focus-tag">{exercise.focus}</span>
              </div>
              <ExerciseDemoGif exercise={exercise} />
              <span className="eyebrow exercise-steps-label">INSTRUCCIONES</span>
              <ol className="exercise-catalog-steps">
                {exercise.cues.slice(0, 3).map((cue, step) => (
                  <li key={`${exercise.id}-${step}`}>
                    <span>{step + 1}</span>
                    <p>{cue}</p>
                  </li>
                ))}
              </ol>
              <button type="button" className="button button-dark exercise-guide-button" onClick={() => onOpenGuide(exercise)}>
                <Play size={15} fill="currentColor" />
                Ver guía 3D paso a paso
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="exercise-empty-state" role="status">
          <strong>No encontramos ese ejercicio.</strong>
          <p>Prueba con otra palabra, una zona del cuerpo o parte de una instrucción.</p>
          <button type="button" className="button button-quiet" onClick={() => setQuery("")}>Ver todos los ejercicios</button>
        </div>
      )}
    </section>
  );
}
