import { isoDate, type ExerciseId, type PersonId } from "./plan";
import { canonicalYoutubeUrl, type PersonVideoLinks, type VideoKind } from "./videos";

export type Feel = "fácil" | "adecuado" | "difícil" | "molestia";
export type ExerciseResult = {
  exerciseId: ExerciseId;
  name: string;
  unit: "reps" | "seg";
  target: number;
  setCounts: number[];
};
export type SessionLog = {
  id: string;
  person: PersonId;
  date: string;
  workout: string;
  feel: Feel;
  minutes: number;
  note?: string;
  exerciseResults?: ExerciseResult[];
};
export type ActivityLog = { date: string; person: PersonId; steps?: number; activeMinutes: number; breakDone: boolean; soccer: boolean };
export type VideoPreferences = Partial<Record<PersonId, PersonVideoLinks>>;
export type FitData = { schema: 1; startDate: string; sessions: SessionLog[]; activity: ActivityLog[]; videoLinks?: VideoPreferences; updatedAt: string };
const KEY = "fitmode.local.v1";
export const todayKey = () => isoDate(new Date());

export function loadData(): FitData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const value = JSON.parse(raw) as FitData;
      if (value.schema === 1 && Array.isArray(value.sessions) && Array.isArray(value.activity)) return { ...value, videoLinks: normalizeVideoLinks(value.videoLinks) };
    }
  } catch { /* Mantener la app disponible si el navegador bloquea o daña el almacenamiento. */ }
  return { schema: 1, startDate: todayKey(), sessions: [], activity: [], updatedAt: new Date().toISOString() };
}

export function saveData(value: FitData): FitData {
  const videoLinks = normalizeVideoLinks(value.videoLinks);
  const next = { ...value, ...(Object.keys(videoLinks).length ? { videoLinks } : { videoLinks: undefined }), updatedAt: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function setVideoLink(data: FitData, person: PersonId, kind: VideoKind, value: string): FitData {
  const trimmed = value.trim();
  const canonical = trimmed ? canonicalYoutubeUrl(trimmed) : null;
  if (trimmed && !canonical) throw new Error("Pega un enlace válido de YouTube.");
  const current = normalizeVideoLinks(data.videoLinks);
  const personLinks = { ...(current[person] ?? {}) };
  if (canonical) personLinks[kind] = canonical;
  else delete personLinks[kind];
  const nextLinks = { ...current };
  if (Object.keys(personLinks).length) nextLinks[person] = personLinks;
  else delete nextLinks[person];
  return saveData({ ...data, videoLinks: nextLinks });
}

export function normalizeVideoLinks(value: unknown): VideoPreferences {
  if (!value || typeof value !== "object") return {};
  const source = value as Record<string, unknown>;
  const result: VideoPreferences = {};
  for (const person of ["sebastian", "jeronimo"] as PersonId[]) {
    const entry = source[person];
    if (!entry || typeof entry !== "object") continue;
    const links: PersonVideoLinks = {};
    for (const kind of ["warmup", "cooldown"] as VideoKind[]) {
      const raw = (entry as Record<string, unknown>)[kind];
      const canonical = typeof raw === "string" ? canonicalYoutubeUrl(raw) : null;
      if (canonical) links[kind] = canonical;
    }
    if (Object.keys(links).length) result[person] = links;
  }
  return result;
}

export function upsertActivity(data: FitData, patch: Partial<ActivityLog> & Pick<ActivityLog, "person">): FitData {
  const date = patch.date ?? todayKey();
  const current = data.activity.find(item => item.date === date && item.person === patch.person);
  const entry: ActivityLog = { activeMinutes: 0, breakDone: false, soccer: false, ...current, ...patch, date, person: patch.person };
  const next = { ...data, activity: [...data.activity.filter(item => !(item.date === date && item.person === patch.person)), entry] };
  return saveData(next);
}

export function addSession(data: FitData, log: Omit<SessionLog, "id">): FitData {
  return saveData({ ...data, sessions: [...data.sessions, { ...log, id: crypto.randomUUID() }] });
}

export function formatExerciseResults(results?: ExerciseResult[]): string {
  if (!results?.length) return "";
  return results.map(result => {
    const unitLabel = result.unit === "seg" ? "s" : "rep";
    const counts = result.setCounts.map(value => `${value} ${unitLabel}`).join(" + ");
    return `${result.name}: ${counts} (sugerencia ${result.target} ${unitLabel}/serie)`;
  }).join("; ");
}

export function exportData(data: FitData): void {
  const blob = new Blob([JSON.stringify({ format: "fitmode-export-v1", data }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `fitmode-${todayKey()}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export async function importData(file: File): Promise<FitData> {
  const parsed = JSON.parse(await file.text()) as { format?: string; data?: FitData };
  const value = parsed.data;
  if (parsed.format !== "fitmode-export-v1" || !value || value.schema !== 1 || !Array.isArray(value.sessions) || !Array.isArray(value.activity) || typeof value.startDate !== "string") throw new Error("Ese archivo no parece una exportación válida de FitMode.");
  return saveData({ ...value, videoLinks: normalizeVideoLinks(value.videoLinks) });
}

export function buildProgressPrompt(data: FitData): string {
  const recent = data.sessions.slice(-20);
  const names: Record<PersonId, string> = { sebastian: "Sebastián", jeronimo: "Jerónimo" };
  const sessions = recent.length ? recent.map(session => {
    const results = formatExerciseResults(session.exerciseResults);
    return `- ${session.date}: ${names[session.person]}, rutina ${session.workout}, ${session.minutes} min, sensación: ${session.feel}${results ? `, realizado: ${results}` : ""}${session.note ? `, nota: ${session.note}` : ""}`;
  }).join("\n") : "- Todavía no hay sesiones registradas.";
  return `Ayúdame a revisar con prudencia una rutina doméstica para dos adolescentes (14 y 12 años), principiantes, sin equipamiento especial. No sugieras dietas, pérdida de peso, objetivos de calorías, suplementos ni entrenar hasta el fallo. Prioriza técnica, descanso y constancia. Usa estos registros para sugerir qué mantener, qué simplificar y si hace falta descansar más. Si se reporta dolor, recomienda parar y avisar a un adulto.\n\nRegistros recientes:\n${sessions}\n\n¿Puedes dar 3 observaciones y cambios pequeños para la próxima semana? No incluyas ni infieras peso, altura o información médica.`;
}
