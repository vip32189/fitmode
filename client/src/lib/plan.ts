export type PersonId = "sebastian" | "jeronimo";
export type ExerciseId = "squat" | "wall-pushup" | "bridge" | "bird-dog" | "dead-bug" | "calf-raise" | "wall-slide" | "hip-hinge" | "knee-pushup" | "heel-slide" | "prone-w" | "reverse-lunge" | "wall-sit" | "glute-bridge-march" | "side-plank-knees" | "prone-snow-angel" | "wall-scapular" | "march-in-place";
export type Exercise = { id: ExerciseId; name: string; focus: string; reps: number; unit: "reps" | "seg"; rest: number; sets?: number; cues: string[]; gifUrl?: string; gifAlt?: string };
export type Workout = { id: string; title: string; week: number; focus: string; exercises: Exercise[] };

const gymMotionGif = (id: number) => `https://gymmotion.com/assets/free-exercises/${id}.gif`;
const makeExercise = (id: ExerciseId, name: string, focus: string, reps: number, unit: "reps" | "seg", cues: string[], gif?: { id: number; alt: string }): Exercise => ({ id, name, focus, reps, unit, rest: 60, cues, ...(gif ? { gifUrl: gymMotionGif(gif.id), gifAlt: gif.alt } : {}) });
const catalog: Record<ExerciseId, Exercise> = {
  squat: makeExercise("squat", "Sentadilla con pausa", "Piernas y glúteos", 8, "reps", ["Párate con los pies cómodos, aproximadamente al ancho de las caderas; una silla estable puede quedar detrás como referencia, no como apoyo para dejarte caer.", "Lleva la cadera un poco atrás y dobla las rodillas en un recorrido cómodo; pausa un instante manteniendo los pies apoyados.", "Empuja el suelo para volver a estar de pie. Mantén las rodillas alineadas con los pies y no fuerces profundidad."], { id: 1575, alt: "Demostración GIF de sentadilla con peso corporal y pausa" }),
  "wall-pushup": makeExercise("wall-pushup", "Flexión contra la pared", "Pecho y brazos", 8, "reps", ["Ponte frente a una pared y apoya las manos a la altura del pecho, un poco más abiertas que los hombros.", "Da un pequeño paso atrás y mantén cabeza, tronco y piernas alineados.", "Acerca el pecho a la pared doblando los codos; empuja la pared para volver sin arquear la espalda."]),
  bridge: makeExercise("bridge", "Puente de glúteos", "Cadera y tronco", 8, "reps", ["Acuéstate boca arriba con las rodillas dobladas y los pies apoyados.", "Aprieta suavemente los glúteos y eleva la cadera hasta formar una línea cómoda entre hombros y rodillas.", "Baja despacio; no empujes con la espalda ni exageres el arco lumbar."]),
  "bird-dog": makeExercise("bird-dog", "Bird-dog (brazo y pierna opuestos)", "Equilibrio y tronco", 6, "reps", ["Ponte en cuatro apoyos: manos debajo de hombros y rodillas debajo de caderas.", "Extiende despacio un brazo y la pierna contraria, sin girar la cadera ni levantar demasiado la pierna.", "Vuelve al centro con control y cambia de lado."], { id: 2261, alt: "Demostración GIF de bird-dog extendiendo brazo y pierna contrarios" }),
  "dead-bug": makeExercise("dead-bug", "Dead bug (talón alternado)", "Control del tronco", 6, "reps", ["Acuéstate boca arriba y dobla las rodillas; deja la espalda en una posición cómoda.", "Baja lentamente un talón hacia el suelo mientras mantienes quieto el tronco.", "Vuelve y alterna. Haz el recorrido más pequeño si la espalda se arquea."], { id: 1968, alt: "Demostración GIF del ejercicio dead bug" }),
  "calf-raise": makeExercise("calf-raise", "Elevación de talones", "Pantorrillas y equilibrio", 10, "reps", ["Ponte junto a una pared para tocarla si necesitas equilibrio.", "Sube despacio sobre la parte delantera de los pies, sin rebotar.", "Baja los talones con control hasta el suelo."]),
  "wall-slide": makeExercise("wall-slide", "Deslizamiento de brazos en pared", "Hombros y postura", 8, "reps", ["Ponte cerca de la pared y coloca los brazos doblados en forma de W, solo si es cómodo.", "Desliza los brazos hacia arriba hasta donde puedas sin encoger los hombros ni arquear la espalda.", "Regresa despacio a la forma de W."]),
  "hip-hinge": makeExercise("hip-hinge", "Bisagra de cadera", "Glúteos y parte posterior de las piernas", 8, "reps", ["Ponte de pie con rodillas suaves y manos en las caderas.", "Lleva la cadera hacia atrás e inclina un poco el tronco, manteniendo la espalda larga.", "Empuja el suelo y vuelve a estar de pie; no arquees la zona lumbar."]),
  "knee-pushup": makeExercise("knee-pushup", "Flexión con apoyo de rodillas", "Pecho y brazos", 6, "reps", ["Apoya manos un poco más anchas que los hombros y rodillas sobre una superficie cómoda.", "Mantén cabeza, tronco y caderas alineados desde las rodillas.", "Dobla los codos para acercar el pecho al suelo y empuja para volver sin hundir la espalda."]),
  "prone-w": makeExercise("prone-w", "Elevación suave en W boca abajo", "Espalda alta y hombros", 6, "reps", ["Acuéstate boca abajo sobre una superficie cómoda, con la frente mirando al suelo.", "Dobla los codos en forma de W y junta suavemente los omóplatos, sin levantar el pecho ni arquear la espalda.", "Suelta y vuelve a apoyar los brazos. Es control ligero; no sustituye una tracción progresiva ni se hace con muebles."]),
  "heel-slide": makeExercise("heel-slide", "Deslizamiento de talón", "Tronco y control de cadera", 6, "reps", ["Acuéstate boca arriba con rodillas dobladas y pies apoyados.", "Desliza un talón lentamente hacia delante sin girar la pelvis ni arquear la espalda.", "Vuelve con control y alterna; acorta el recorrido si pierdes la postura."]),
  "reverse-lunge": makeExercise("reverse-lunge", "Zancada atrás corta", "Piernas y equilibrio", 6, "reps", ["Ponte de pie con espacio detrás; si el equilibrio cuesta, haz el movimiento más corto y cerca de una pared.", "Da un paso pequeño atrás y flexiona ambas rodillas solo un poco, manteniendo el pie delantero apoyado.", "Vuelve al centro con control y alterna. Cada paso atrás y regreso cuenta una repetición; no saltes."]),
  "wall-sit": makeExercise("wall-sit", "Sentadilla isométrica en pared", "Piernas", 10, "seg", ["Apoya la espalda en una pared y adelanta los pies lo suficiente para sentir estabilidad.", "Deslízate apenas hacia abajo; no hace falta llegar a 90 grados ni bajar si molesta la rodilla.", "Mantén una respiración tranquila y vuelve arriba con las manos en los muslos si hace falta. Para si duele."]),
  "glute-bridge-march": makeExercise("glute-bridge-march", "Puente con marcha alternada", "Glúteos y tronco", 6, "reps", ["Empieza en un puente bajo: boca arriba, rodillas dobladas y cadera elevada solo un poco.", "Sin girar la pelvis, despega un pie unos centímetros y vuelve a apoyarlo; alterna despacio.", "Si la cadera se balancea o se arquea la espalda, deja los pies apoyados y haz el puente normal."]),
  "side-plank-knees": makeExercise("side-plank-knees", "Plancha lateral con rodillas", "Oblicuos y tronco", 10, "seg", ["Acuéstate de lado y apoya el antebrazo y las rodillas dobladas; hombro lejos de la oreja.", "Eleva un poco la cadera y mantén el cuerpo cómodo. Haz unos segundos de cada lado.", "Suma el tiempo de ambos lados en el contador. Si molesta el hombro, muñeca o espalda, para y usa bird-dog."]),
  "prone-snow-angel": makeExercise("prone-snow-angel", "Ángel invertido en el suelo", "Espalda alta y hombros", 6, "reps", ["Acuéstate boca abajo con la frente mirando al suelo y los brazos cerca de los costados.", "Desliza las manos despacio hacia afuera y arriba solo hasta donde el hombro esté cómodo.", "Vuelve por el mismo camino sin levantar el pecho ni apretar el cuello."]),
  "wall-scapular": makeExercise("wall-scapular", "Empuje escapular en pared", "Hombros y espalda alta", 8, "reps", ["Ponte frente a la pared, apoya las manos a la altura del pecho y mantén los codos casi estirados.", "Sin doblar los codos, deja que el pecho se acerque un poco y luego empuja la pared separando suavemente los omóplatos.", "Muévete poco y con control. No encorves el cuello ni arquees la espalda."]),
  "march-in-place": makeExercise("march-in-place", "Marcha controlada en el sitio", "Piernas y coordinación", 10, "reps", ["Ponte de pie con espacio alrededor y brazos sueltos.", "Levanta una rodilla solo hasta donde puedas mantenerte cómodo y estable.", "Baja suave y alterna; cada levantamiento cuenta una repetición. Sin saltos ni prisa."]),
};

const ids = (...values: ExerciseId[]) => values.map(id => catalog[id]);
const buildWeek = (person: PersonId, week: number, focus: string, titles: string[], sessions: ExerciseId[][]): Workout[] => sessions.map((exerciseIds, index) => ({
  id: `${person === "sebastian" ? "S" : "J"}-S${week}-${index + 1}`,
  title: titles[index],
  week,
  focus,
  exercises: ids(...exerciseIds),
}));

// Las 20 sesiones cambian combinación y orden; se mantienen versiones domésticas sin anclajes improvisados.
const monthlyPlan: Record<PersonId, Workout[][]> = {
  sebastian: [
    buildWeek("sebastian", 1, "Técnica y control", ["Base tranquila", "Cadera y postura", "Coordinación de cuerpo completo"], [
      ["squat", "wall-pushup", "bridge", "prone-w", "dead-bug"],
      ["hip-hinge", "knee-pushup", "bird-dog", "calf-raise", "wall-slide"],
      ["reverse-lunge", "wall-scapular", "glute-bridge-march", "heel-slide", "prone-snow-angel"],
    ]),
    buildWeek("sebastian", 2, "Pausas y movimientos distintos", ["Piernas y postura", "Empuje y control", "Equilibrio suave"], [
      ["wall-sit", "knee-pushup", "hip-hinge", "side-plank-knees", "prone-snow-angel"],
      ["squat", "wall-pushup", "bird-dog", "wall-slide", "glute-bridge-march"],
      ["reverse-lunge", "wall-scapular", "prone-w", "dead-bug", "wall-slide"],
    ]),
    buildWeek("sebastian", 3, "Coordinación y equilibrio", ["Cadera estable", "Control de tronco", "Movilidad y piernas"], [
      ["hip-hinge", "wall-pushup", "glute-bridge-march", "side-plank-knees", "wall-slide"],
      ["wall-sit", "knee-pushup", "heel-slide", "prone-snow-angel", "bridge"],
      ["squat", "wall-scapular", "bird-dog", "wall-slide", "march-in-place"],
    ]),
    buildWeek("sebastian", 4, "Consolidación sin pruebas máximas", ["Repaso de técnica A", "Repaso de técnica B", "Cierre cómodo"], [
      ["reverse-lunge", "wall-pushup", "bridge", "wall-slide", "side-plank-knees"],
      ["hip-hinge", "knee-pushup", "prone-snow-angel", "heel-slide", "calf-raise"],
      ["wall-sit", "wall-scapular", "glute-bridge-march", "bird-dog", "prone-w"],
    ]),
  ],
  jeronimo: [
    buildWeek("jeronimo", 1, "Fuerza ligera complementaria al fútbol", ["Estabilidad y empuje", "Control sin impacto"], [
      ["knee-pushup", "hip-hinge", "glute-bridge-march", "bird-dog", "wall-slide"],
      ["wall-sit", "wall-pushup", "bridge", "dead-bug", "prone-w"],
    ]),
    buildWeek("jeronimo", 2, "Técnica variada, piernas moderadas", ["Postura y coordinación", "Espalda y core"], [
      ["squat", "wall-scapular", "glute-bridge-march", "dead-bug", "march-in-place"],
      ["hip-hinge", "knee-pushup", "calf-raise", "bird-dog", "prone-w"],
    ]),
    buildWeek("jeronimo", 3, "Coordinación y control", ["Cadera y equilibrio", "Postura y tronco"], [
      ["reverse-lunge", "wall-pushup", "heel-slide", "prone-w", "glute-bridge-march"],
      ["wall-sit", "knee-pushup", "dead-bug", "wall-slide", "hip-hinge"],
    ]),
    buildWeek("jeronimo", 4, "Consolidación según el fútbol", ["Cuerpo completo suave", "Repaso con recuperación"], [
      ["squat", "knee-pushup", "side-plank-knees", "prone-snow-angel", "bridge"],
      ["hip-hinge", "wall-scapular", "calf-raise", "bird-dog", "wall-slide"],
    ]),
  ],
};

export const workouts: Workout[] = [...monthlyPlan.sebastian, ...monthlyPlan.jeronimo].flat();
export const exerciseCatalog: Exercise[] = Object.values(catalog);

export function workoutFor(date: Date, person: PersonId = "sebastian", startDate?: string): Workout | null {
  const scheduledSession = person === "sebastian" ? ({ 1: 0, 3: 1, 5: 2 } as Record<number, number>)[date.getDay()] : ({ 1: 0, 5: 1 } as Record<number, number>)[date.getDay()];
  if (scheduledSession === undefined) return null;
  const offset = startDate ? dayOffset(startDate, date) : 0;
  if (startDate && (offset < 0 || offset >= 28)) return null;
  const weekIndex = startDate ? Math.floor(offset / 7) : 0;
  return monthlyPlan[person][weekIndex][scheduledSession] ?? null;
}

export function isoDate(date: Date): string {
  const y = date.getFullYear(); const m = String(date.getMonth() + 1).padStart(2, "0"); const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
export function dayOffset(start: string, current: Date): number {
  const a = new Date(`${start}T12:00:00`); const b = new Date(current.getFullYear(), current.getMonth(), current.getDate(), 12);
  return Math.floor((b.getTime() - a.getTime()) / 86400000);
}
export function phaseFor(start: string, current: Date): number {
  return Math.max(1, Math.min(4, Math.floor(dayOffset(start, current) / 7) + 1));
}
export function doseFor(person: PersonId, phase: number, exercise: Exercise, latestFeel?: string, sessionDate?: string, today = new Date()): Exercise {
  const ageDays = sessionDate ? Math.floor((Date.parse(`${isoDate(today)}T12:00:00`) - Date.parse(`${sessionDate}T12:00:00`)) / 86400000) : Infinity;
  const canProgress = phase >= 2 && (latestFeel === "fácil" || latestFeel === "adecuado") && ageDays >= 0 && ageDays <= 10;
  const reps = exercise.reps + (canProgress && exercise.unit === "reps" && exercise.reps < 10 ? 1 : 0);
  const sets = canProgress ? 2 : 1;
  const personNote = person === "jeronimo" ? "Si hoy hay fútbol, partido intenso o piernas cansadas, omite esta fuerza y recupera; no acumules sesiones perdidas." : "Aprende la técnica sin prisa; no hace falta llegar al fallo.";
  return { ...exercise, reps, cues: [...exercise.cues, personNote], rest: 60, sets };
}
export function monthDays(start: string, count = 30): Date[] {
  const base = new Date(`${start}T12:00:00`);
  return Array.from({ length: count }, (_, i) => { const d = new Date(base); d.setDate(base.getDate() + i); return d; });
}
export function greetingDate(date: Date): string {
  return new Intl.DateTimeFormat("es", { weekday: "long", day: "numeric", month: "long" }).format(date);
}
