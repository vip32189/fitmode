import { describe, expect, it, vi } from "vitest";
import { buildProgressPrompt, formatExerciseResults, normalizeVideoLinks, saveData, type ExerciseResult, type FitData } from "./storage";

const results: ExerciseResult[] = [
  { exerciseId: "squat", name: "Sentadilla con pausa", unit: "reps", target: 8, setCounts: [11, 12] },
  { exerciseId: "dead-bug", name: "Dead bug", unit: "seg", target: 20, setCounts: [25] },
];

const data: FitData = {
  schema: 1,
  startDate: "2026-12-01",
  sessions: [{ id: "session-1", person: "sebastian", date: "2026-12-30", workout: "S-S4-1", feel: "adecuado", minutes: 28, exerciseResults: results }],
  activity: [],
  updatedAt: "2026-12-30T12:00:00.000Z",
};

describe("registro de resultados reales", () => {
  it("formatea cantidades por serie y mantiene la dosis como sugerencia", () => {
    expect(formatExerciseResults(results)).toBe("Sentadilla con pausa: 11 rep + 12 rep (sugerencia 8 rep/serie); Dead bug: 25 s (sugerencia 20 s/serie)");
  });

  it("incluye repeticiones y segundos reales en el prompt local de progreso", () => {
    const prompt = buildProgressPrompt(data);
    expect(prompt).toContain("realizado: Sentadilla con pausa: 11 rep + 12 rep (sugerencia 8 rep/serie)");
    expect(prompt).toContain("Dead bug: 25 s (sugerencia 20 s/serie)");
    expect(prompt).not.toContain("peso corporal del usuario");
  });
});

describe("preferencias locales de video", () => {
  it("conserva un enlace válido distinto por perfil y descarta valores no YouTube", () => {
    expect(normalizeVideoLinks({
      sebastian: { warmup: "https://youtu.be/f3zOrYCwquE?si=custom", cooldown: "javascript:alert(1)" },
      jeronimo: { cooldown: "https://www.youtube.com/watch?v=Or7XO6KEw5c" },
      outsider: { warmup: "https://youtu.be/f3zOrYCwquE" },
    })).toEqual({
      sebastian: { warmup: "https://www.youtube.com/watch?v=f3zOrYCwquE" },
      jeronimo: { cooldown: "https://www.youtube.com/watch?v=Or7XO6KEw5c" },
    });
  });

  it("acepta datos previos sin preferencias y no crea entradas para ellos", () => {
    expect(normalizeVideoLinks(undefined)).toEqual({});
  });

  it("propaga fallos de almacenamiento en vez de simular un guardado correcto", () => {
    vi.stubGlobal("localStorage", { setItem: () => { throw new Error("QuotaExceededError"); } });
    try {
      expect(() => saveData(data)).toThrow("QuotaExceededError");
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
