import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { PersonId } from "@/lib/plan";
import { canonicalYoutubeUrl, type PersonVideoLinks, type VideoKind } from "@/lib/videos";
import type { VideoPreferences as StoredVideoPreferences } from "@/lib/storage";

const people: Array<{ id: PersonId; name: string }> = [{ id: "sebastian", name: "Sebastián" }, { id: "jeronimo", name: "Jerónimo" }];
const kinds: Array<{ id: VideoKind; title: string; placeholder: string; note: string }> = [
  { id: "warmup", title: "Calentamiento", placeholder: "https://youtu.be/...", note: "Por defecto: video sin equipo de MadFit (aprox. 6:37)." },
  { id: "cooldown", title: "Estiramiento final", placeholder: "https://www.youtube.com/watch?v=...", note: "Por defecto: el video de Gym Virtual que compartiste (aprox. 11:47)." },
];
type Drafts = Record<PersonId, Record<VideoKind, string>>;

function draftsFrom(links?: StoredVideoPreferences): Drafts {
  return Object.fromEntries(people.map(person => [person.id, { warmup: links?.[person.id]?.warmup ?? "", cooldown: links?.[person.id]?.cooldown ?? "" }])) as Drafts;
}

export default function VideoPreferences({ videoLinks, onSave }: {
  videoLinks?: StoredVideoPreferences;
  onSave: (person: PersonId, kind: VideoKind, value: string) => boolean;
}) {
  const [drafts, setDrafts] = useState<Drafts>(() => draftsFrom(videoLinks));
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [saved, setSaved] = useState(false);
  useEffect(() => { setDrafts(draftsFrom(videoLinks)); setErrors({}); }, [videoLinks]);
  const fieldKey = (person: PersonId, kind: VideoKind) => `${person}-${kind}`;
  const save = () => {
    const nextErrors: Partial<Record<string, string>> = {};
    for (const person of people) for (const kind of kinds) {
      const value = drafts[person.id][kind.id].trim();
      if (value && !canonicalYoutubeUrl(value)) nextErrors[fieldKey(person.id, kind.id)] = "Pega un enlace válido de YouTube (youtu.be o youtube.com).";
    }
    setErrors(nextErrors); setSaved(false);
    if (Object.keys(nextErrors).length) return;
    let allSaved = true;
    for (const person of people) for (const kind of kinds) {
      const value = drafts[person.id][kind.id].trim();
      if (!onSave(person.id, kind.id, value ? canonicalYoutubeUrl(value)! : "")) allSaved = false;
    }
    setSaved(allSaved);
  };
  return <section className="video-preferences-card">
    <div className="video-preferences-heading"><span className="video-preferences-icon"><Link2 size={18} /></span><div><span className="eyebrow">PERSONALIZAR VIDEOS</span><h2>Un enlace para cada uno</h2><p>Usen enlaces de YouTube distintos para Sebastián y Jerónimo. Se guardan solo en este dispositivo y en la exportación JSON.</p></div></div>
    <div className="duo-grid video-preferences-grid">{people.map(person => <article className="video-person-card" key={person.id}><h3>{person.name}</h3>{kinds.map(kind => { const key = fieldKey(person.id, kind.id); return <label className="field-label" key={kind.id}>{kind.title}<input className="text-field" type="url" inputMode="url" autoComplete="url" placeholder={kind.placeholder} value={drafts[person.id][kind.id]} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : `${key}-note`} onChange={event => { const value = event.target.value; setSaved(false); setDrafts(previous => ({ ...previous, [person.id]: { ...previous[person.id], [kind.id]: value } })); setErrors(previous => ({ ...previous, [key]: undefined })); }} />{errors[key] ? <small className="video-error" id={`${key}-error`}>{errors[key]}</small> : <small className="video-field-note" id={`${key}-note`}>{kind.note}</small>}</label>; })}</article>)}</div>
    <div className="video-preferences-footer"><button className="button button-dark" onClick={save}><Check size={15} />Guardar enlaces</button>{saved && <span role="status" className="video-saved-note">Enlaces guardados para ambos perfiles.</span>}</div>
  </section>;
}
