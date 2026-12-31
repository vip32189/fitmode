import { X } from "lucide-react";
import type { PersonId } from "@/lib/plan";
import { DEFAULT_COOLDOWN_URL, DEFAULT_WARMUP_URL, youtubeEmbedUrl, youtubeVideoId, type VideoKind } from "@/lib/videos";

const people: Record<PersonId, string> = { sebastian: "Sebastián", jeronimo: "Jerónimo" };
const copy: Record<VideoKind, { eyebrow: string; title: string; description: string; action: string; skip: string; source: string }> = {
  warmup: { eyebrow: "ANTES DEL ENTRENAMIENTO", title: "Prepara el cuerpo con calma", description: "Haz movimientos suaves y dinámicos durante unos minutos. El video es opcional: usa un recorrido cómodo, sin rebotes ni dolor.", action: "Empezar la rutina", skip: "Omitir calentamiento", source: "Calentamiento de cuerpo completo · sin equipo" },
  cooldown: { eyebrow: "DESPUÉS DE LOS EJERCICIOS", title: "Vuelta a la calma", description: "Elige estirar suavemente, sin forzar ni rebotar. Detente si aparece dolor o malestar; no hace falta copiar cada posición.", action: "Terminar vuelta a la calma", skip: "Terminar sin video", source: "Estiramiento suave · sigue solo lo que resulte cómodo" },
};

export default function WorkoutPrimer({ person, kind, link, embedded = false, onContinue, onClose }: {
  person: PersonId;
  kind: VideoKind;
  link?: string;
  embedded?: boolean;
  onContinue: () => void;
  onClose: () => void;
}) {
  const details = copy[kind];
  const chosen = link && youtubeVideoId(link) ? link : kind === "warmup" ? DEFAULT_WARMUP_URL : DEFAULT_COOLDOWN_URL;
  const id = youtubeVideoId(chosen)!;
  const embed = youtubeEmbedUrl(id)!;
  const external = `https://www.youtube.com/watch?v=${id}`;
  return <section className={`runner-modal primer-modal${embedded ? " runner-embedded" : ""}`}>
    {!embedded && <button className="icon-button close-runner" aria-label="Cerrar entrenamiento" onClick={onClose}><X size={18} /></button>}
    <span className="eyebrow">{details.eyebrow} · {people[person]}</span>
    <h2>{details.title}</h2>
    <p className="primer-description">{details.description}</p>
    <div className="primer-video-frame"><iframe src={embed} title={`${details.title} · ${people[person]}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
    <div className="primer-video-caption"><span>{details.source}</span><a href={external} target="_blank" rel="noreferrer">Abrir en YouTube</a></div>
    <div className="primer-actions"><button className="button button-dark" onClick={onContinue}>{details.action}</button><button className="button button-quiet" onClick={onContinue}>{details.skip}</button></div>
    <p className="safety-inline">El video no se reproduce automáticamente. Si algo duele, te mareas o te sientes mal, para y avisa a un adulto.</p>
  </section>;
}
