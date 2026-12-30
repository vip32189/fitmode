import { isoDate, type PersonId } from "./plan";

export type Feel = "fácil" | "adecuado" | "difícil" | "molestia";
export type SessionLog = { id: string; person: PersonId; date: string; workout: string; feel: Feel; minutes: number; note?: string };
export type ActivityLog = { date: string; person: PersonId; steps?: number; activeMinutes: number; breakDone: boolean; soccer: boolean };
export type FitData = { schema: 1; startDate: string; sessions: SessionLog[]; activity: ActivityLog[]; updatedAt: string };
const KEY = "fitmode.local.v1";
export const todayKey = () => isoDate(new Date());
export function loadData(): FitData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const value = JSON.parse(raw) as FitData;
      if (value.schema === 1 && Array.isArray(value.sessions) && Array.isArray(value.activity)) return value;
    }
  } catch { /* Mantener la app disponible si el navegador bloquea o daña el almacenamiento. */ }
  return { schema: 1, startDate: todayKey(), sessions: [], activity: [], updatedAt: new Date().toISOString() };
}
export function saveData(value: FitData): FitData {
  const next = { ...value, updatedAt: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
export function upsertActivity(data: FitData, patch: Partial<ActivityLog> & Pick<ActivityLog, "person">): FitData {
  const date = patch.date ?? todayKey();
  const current = data.activity.find(x => x.date === date && x.person === patch.person);
  const entry: ActivityLog = { activeMinutes: 0, breakDone: false, soccer: false, ...current, ...patch, date, person: patch.person };
  const next = { ...data, activity: [...data.activity.filter(x => !(x.date === date && x.person === patch.person)), entry] };
  return saveData(next);
}
export function addSession(data: FitData, log: Omit<SessionLog, "id">): FitData {
  return saveData({ ...data, sessions: [...data.sessions, { ...log, id: crypto.randomUUID() }] });
}
export function exportData(data: FitData): void {
  const blob = new Blob([JSON.stringify({ format: "fitmode-export-v1", data }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob); const a = document.createElement("a");
  a.href = url; a.download = `fitmode-${todayKey()}.json`; a.click(); URL.revokeObjectURL(url);
}
export async function importData(file: File): Promise<FitData> {
  const parsed = JSON.parse(await file.text()) as { format?: string; data?: FitData };
  const value = parsed.data;
  if (parsed.format !== "fitmode-export-v1" || !value || value.schema !== 1 || !Array.isArray(value.sessions) || !Array.isArray(value.activity) || typeof value.startDate !== "string") throw new Error("Ese archivo no parece una exportación válida de FitMode.");
  return saveData(value);
}
export function buildProgressPrompt(data: FitData): string {
  const recent = data.sessions.slice(-20);
  const names: Record<PersonId, string> = { sebastian: "Sebastián", jeronimo: "Jerónimo" };
  const sessions = recent.length ? recent.map(s => `- ${s.date}: ${names[s.person]}, rutina ${s.workout}, ${s.minutes} min, sensación: ${s.feel}${s.note ? `, nota: ${s.note}` : ""}`).join("\n") : "- Todavía no hay sesiones registradas.";
  return `Ayúdame a revisar con prudencia una rutina doméstica para dos adolescentes (14 y 12 años), principiantes, sin equipamiento especial. No sugieras dietas, pérdida de peso, objetivos de calorías, suplementos ni entrenar hasta el fallo. Prioriza técnica, descanso y constancia. Usa estos registros para sugerir qué mantener, qué simplificar y si hace falta descansar más. Si se reporta dolor, recomienda parar y avisar a un adulto.\n\nRegistros recientes:\n${sessions}\n\n¿Puedes dar 3 observaciones y cambios pequeños para la próxima semana? No incluyas ni infieras peso, altura o información médica.`;
}
