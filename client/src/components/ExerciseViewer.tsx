import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ExerciseId } from "@/lib/plan";
import { mixPose, musclesForExercise } from "./exerciseViewerMotion";
import type { MusclePart } from "./exerciseViewerMotion";

const views: Record<ExerciseId, Array<{ title: string; instruction: string; pose: number }>> = {
  squat: [{ title: "1 · Colócate", instruction: "Pies separados cómodamente. Si quieres, deja una silla estable detrás como referencia, sin apoyarte en ella.", pose: 0 }, { title: "2 · Baja con control", instruction: "Lleva la cadera hacia atrás y flexiona las rodillas en un recorrido cómodo; haz una pausa breve sin dejar que las rodillas se junten.", pose: 1 }, { title: "3 · Vuelve arriba", instruction: "Empuja el suelo y vuelve a estar de pie con control. No te dejes caer en la silla.", pose: 2 }],
  "wall-pushup": [{ title: "1 · Manos a la pared", instruction: "Manos a la altura del pecho, algo más abiertas que los hombros. Pies firmes y cuerpo largo.", pose: 0 }, { title: "2 · Acércate", instruction: "Dobla los codos y lleva el pecho hacia la pared. Mantén hombros lejos de las orejas.", pose: 1 }, { title: "3 · Empuja", instruction: "Empuja la pared hasta estirar los brazos sin bloquear los codos.", pose: 2 }],
  bridge: [{ title: "1 · Posición inicial", instruction: "Boca arriba, rodillas dobladas, pies apoyados y separados al ancho de la cadera.", pose: 0 }, { title: "2 · Eleva la cadera", instruction: "Aprieta glúteos y sube la pelvis solo hasta donde la espalda se sienta cómoda.", pose: 1 }, { title: "3 · Baja despacio", instruction: "Desciende vértebra por vértebra hasta apoyar la cadera; no rebotes.", pose: 2 }],
  "bird-dog": [{ title: "1 · Cuatro apoyos", instruction: "Manos bajo hombros, rodillas bajo caderas y espalda quieta.", pose: 0 }, { title: "2 · Extiende", instruction: "Alarga brazo y pierna contraria. Evita girar el tronco o arquear la espalda.", pose: 1 }, { title: "3 · Cambia de lado", instruction: "Regresa al centro con control y repite al otro lado.", pose: 2 }],
  "dead-bug": [{ title: "1 · Boca arriba", instruction: "Túmbate cómodo con rodillas dobladas y abdomen relajado.", pose: 0 }, { title: "2 · Baja un talón", instruction: "Mueve un pie lento hacia el suelo, sin que la espalda se arquee.", pose: 1 }, { title: "3 · Alterna", instruction: "Vuelve y cambia de pierna. Haz el recorrido más pequeño si pierdes control.", pose: 2 }],
  "calf-raise": [{ title: "1 · Apoyo estable", instruction: "Ponte junto a una pared. Tócala con una mano si hace falta.", pose: 0 }, { title: "2 · Sube", instruction: "Eleva los talones lentamente, manteniendo los tobillos rectos.", pose: 1 }, { title: "3 · Desciende", instruction: "Baja los talones con control hasta tocar el suelo.", pose: 2 }],
  "wall-slide": [{ title: "1 · Forma de W", instruction: "Espalda y brazos cerca de la pared; codos doblados, hombros relajados.", pose: 0 }, { title: "2 · Desliza", instruction: "Sube las manos por la pared solo hasta donde sea cómodo.", pose: 1 }, { title: "3 · Regresa", instruction: "Baja lentamente a la W. No fuerces el rango del hombro.", pose: 2 }],
  "hip-hinge": [{ title: "1 · De pie", instruction: "Pies firmes, rodillas suaves y espalda larga.", pose: 0 }, { title: "2 · Cadera atrás", instruction: "Lleva la cadera atrás; el tronco se inclina sin redondear la espalda.", pose: 1 }, { title: "3 · Vuelve", instruction: "Empuja el suelo y vuelve de pie, sin echarte hacia atrás.", pose: 2 }],
  "knee-pushup": [{ title: "1 · Apoyo de rodillas", instruction: "Manos bajo hombros y rodillas apoyadas; cabeza, caderas y rodillas alineadas.", pose: 0 }, { title: "2 · Acerca el pecho", instruction: "Dobla los codos con cuerpo alineado; baja solo hasta donde controles.", pose: 1 }, { title: "3 · Empuja", instruction: "Vuelve sin hundir la cintura ni bloquear los codos.", pose: 2 }],
  "heel-slide": [{ title: "1 · Boca arriba", instruction: "Rodillas dobladas, pelvis quieta y zona lumbar cómoda.", pose: 0 }, { title: "2 · Desliza", instruction: "Desliza un talón hacia delante manteniendo las caderas niveladas.", pose: 1 }, { title: "3 · Alterna", instruction: "Regresa despacio y cambia de lado; acorta el recorrido si pierdes control.", pose: 2 }],
  "prone-w": [{ title: "1 · Boca abajo", instruction: "Apoya frente y torso; dobla los codos en forma de W.", pose: 0 }, { title: "2 · Junta suavemente", instruction: "Acerca omóplatos sin levantar el pecho ni arquear la espalda.", pose: 1 }, { title: "3 · Suelta", instruction: "Relaja y apoya los brazos. Control ligero; no sustituye una tracción progresiva.", pose: 2 }],
  "reverse-lunge": [{ title: "1 · De pie", instruction: "Pies cómodos y espacio detrás; usa un recorrido pequeño.", pose: 0 }, { title: "2 · Paso corto", instruction: "Lleva un pie atrás y flexiona poco las rodillas, con el pie delantero firme.", pose: 1 }, { title: "3 · Regresa", instruction: "Vuelve al centro y alterna. No saltes ni fuerces profundidad.", pose: 2 }],
  "wall-sit": [{ title: "1 · Espalda a la pared", instruction: "Pies algo adelantados y espalda apoyada, sin deslizarte aún.", pose: 0 }, { title: "2 · Baja poco", instruction: "Deslízate solo un poco, en un ángulo cómodo; no hace falta llegar a 90°.", pose: 1 }, { title: "3 · Sube", instruction: "Empuja el suelo para volver arriba. Para si la rodilla duele.", pose: 2 }],
  "glute-bridge-march": [{ title: "1 · Puente bajo", instruction: "Boca arriba, rodillas dobladas y pelvis elevada solo un poco.", pose: 0 }, { title: "2 · Despega un pie", instruction: "Levanta un pie unos centímetros sin girar la pelvis.", pose: 1 }, { title: "3 · Alterna", instruction: "Vuelve a apoyar y cambia. Si pierdes control, haz el puente normal.", pose: 2 }],
  "side-plank-knees": [{ title: "1 · De lado", instruction: "Antebrazo bajo el hombro, rodillas dobladas y apoyadas.", pose: 0 }, { title: "2 · Eleva poco", instruction: "Sube la cadera un poco manteniendo el cuello cómodo.", pose: 1 }, { title: "3 · Cambia", instruction: "Baja con control y repite del otro lado; detente si molesta el hombro.", pose: 2 }],
  "prone-snow-angel": [{ title: "1 · Boca abajo", instruction: "Apoya la frente y deja los brazos cerca de los costados.", pose: 0 }, { title: "2 · Abre los brazos", instruction: "Desliza las manos hacia afuera y arriba hasta donde el hombro esté cómodo.", pose: 1 }, { title: "3 · Vuelve", instruction: "Regresa despacio sin levantar el pecho ni apretar el cuello.", pose: 2 }],
  "wall-scapular": [{ title: "1 · Manos a la pared", instruction: "Apoya las manos a la altura del pecho y deja los codos casi estirados.", pose: 0 }, { title: "2 · Separa omóplatos", instruction: "Empuja suavemente la pared sin doblar los codos ni encorvar el cuello.", pose: 1 }, { title: "3 · Regresa", instruction: "Relaja el movimiento sin hundir la espalda.", pose: 2 }],
  "march-in-place": [{ title: "1 · De pie", instruction: "Ponte estable con espacio alrededor y brazos sueltos.", pose: 0 }, { title: "2 · Rodilla arriba", instruction: "Levanta una rodilla solo hasta donde te sientas estable.", pose: 1 }, { title: "3 · Alterna", instruction: "Baja suave y cambia de lado; sin saltos ni prisa.", pose: 2 }],
};

type Point3 = [number, number, number];
type Pose = Record<string, Point3>;
const point = (x: number, y: number, z = 0): Point3 => [x, y, z];
const standing: Pose = { head: point(0, 1.62), shoulder: point(0, 1.25), hip: point(0, .78), elbow: point(-.16, 1.02, .08), wrist: point(-.2, .78, .12), knee: point(.02, .42, .08), ankle: point(.03, .08, .08), foot: point(.12, .07, .12) };

function poseFor(id: ExerciseId, n: number): Pose {
  const active = n === 1;
  if (id === "squat") return active ? { ...standing, shoulder: point(.12, 1.13), hip: point(.1, .56), knee: point(.28, .31, .08), ankle: point(.04, .08, .08), elbow: point(-.2, .94, .1) } : standing;
  if (id === "wall-pushup") return active ? { ...standing, shoulder: point(-.07, 1.24), hip: point(-.11, .78), elbow: point(.25, 1.02, .06), wrist: point(.56, .87, .04) } : { ...standing, wrist: point(.56, .87, .04), elbow: point(.26, 1.05, .04) };
  if (id === "calf-raise") return active ? { ...standing, ankle: point(.03, .16, .08), foot: point(.12, .13, .12) } : standing;
  if (id === "wall-slide") return active ? { ...standing, elbow: point(-.2, 1.39, .05), wrist: point(-.2, 1.56, .1) } : { ...standing, elbow: point(-.22, 1.12, .05), wrist: point(-.21, 1.23, .08) };
  if (id === "bridge") return active ? { head: point(-.78, .17), shoulder: point(-.51, .2), hip: point(.12, .55), elbow: point(-.5, .14, .1), wrist: point(-.27, .11, .1), knee: point(.48, .2), ankle: point(.78, .08), foot: point(.92, .08) } : { head: point(-.78, .17), shoulder: point(-.51, .2), hip: point(.04, .18), elbow: point(-.5, .14, .1), wrist: point(-.27, .11, .1), knee: point(.48, .2), ankle: point(.78, .08), foot: point(.92, .08) };
  if (id === "bird-dog") return active ? { head: point(-.72, .83), shoulder: point(-.48, .75), hip: point(.1, .68), elbow: point(-.3, .64), wrist: point(-.08, .57, .12), knee: point(.43, .32, .08), ankle: point(.82, .72), foot: point(.99, .75) } : { head: point(-.72, .83), shoulder: point(-.48, .75), hip: point(.1, .68), elbow: point(-.34, .98, .1), wrist: point(-.32, .73, .14), knee: point(.43, .32, .08), ankle: point(.66, .34), foot: point(.78, .34) };
  if (id === "hip-hinge") return active ? { ...standing, hip: point(-.22, .73), shoulder: point(-.2, 1.15), head: point(-.2, 1.53), knee: point(.1, .4), ankle: point(.03, .08), foot: point(.12, .07) } : standing;
  if (id === "reverse-lunge") return active ? { ...standing, hip: point(.06, .72), shoulder: point(-.05, 1.15), knee: point(-.18, .31), ankle: point(-.32, .08), foot: point(-.45, .07) } : standing;
  if (id === "wall-sit") return active ? { ...standing, hip: point(-.05, .56), shoulder: point(-.03, .98), knee: point(.3, .35), ankle: point(.06, .08), foot: point(.18, .07) } : standing;
  if (id === "glute-bridge-march") return active ? { head: point(-.78, .17), shoulder: point(-.51, .2), hip: point(.12, .53), elbow: point(-.5, .14, .1), wrist: point(-.27, .11, .1), knee: point(.43, .25), ankle: point(.73, .5), foot: point(.78, .57) } : { head: point(-.78, .17), shoulder: point(-.51, .2), hip: point(.04, .18), elbow: point(-.5, .14, .1), wrist: point(-.27, .11, .1), knee: point(.48, .2), ankle: point(.78, .08), foot: point(.92, .08) };
  if (id === "side-plank-knees") return active ? { head: point(-.81, .42), shoulder: point(-.52, .39), hip: point(.02, .42), elbow: point(-.62, .24), wrist: point(-.7, .1), knee: point(.42, .28), ankle: point(.75, .2), foot: point(.84, .18) } : { head: point(-.81, .18), shoulder: point(-.52, .2), hip: point(.02, .18), elbow: point(-.62, .12), wrist: point(-.7, .08), knee: point(.42, .14), ankle: point(.75, .1), foot: point(.84, .1) };
  if (id === "prone-snow-angel") return active ? { head: point(-.8, .17), shoulder: point(-.5, .2), hip: point(.15, .16), elbow: point(-.27, .34), wrist: point(.02, .38), knee: point(.5, .15), ankle: point(.8, .1), foot: point(.9, .1) } : { head: point(-.8, .17), shoulder: point(-.5, .2), hip: point(.15, .16), elbow: point(-.4, .24), wrist: point(-.28, .23), knee: point(.5, .15), ankle: point(.8, .1), foot: point(.9, .1) };
  if (id === "wall-scapular") return active ? { ...standing, shoulder: point(-.04, 1.25), elbow: point(.22, 1.04), wrist: point(.56, .9) } : { ...standing, elbow: point(.2, 1.04), wrist: point(.56, .9) };
  if (id === "march-in-place") return active ? { ...standing, elbow: point(-.16, 1.02), wrist: point(-.2, .78), knee: point(.12, .72), ankle: point(.15, .4), foot: point(.27, .4) } : standing;
  if (id === "knee-pushup") return active ? { head: point(-.8, .48), shoulder: point(-.5, .45), hip: point(.08, .4), elbow: point(-.48, .3), wrist: point(-.5, .13), knee: point(.5, .28), ankle: point(.8, .12), foot: point(.9, .12) } : { head: point(-.8, .48), shoulder: point(-.5, .45), hip: point(.08, .4), elbow: point(-.4, .53), wrist: point(-.5, .13), knee: point(.5, .28), ankle: point(.8, .12), foot: point(.9, .12) };
  if (id === "prone-w") return active ? { head: point(-.8, .2), shoulder: point(-.5, .2), hip: point(.15, .16), elbow: point(-.4, .35), wrist: point(-.32, .39), knee: point(.5, .15), ankle: point(.8, .1), foot: point(.9, .1) } : { head: point(-.8, .12), shoulder: point(-.5, .16), hip: point(.15, .15), elbow: point(-.4, .28), wrist: point(-.32, .3), knee: point(.5, .15), ankle: point(.8, .1), foot: point(.9, .1) };
  return active ? { head: point(-.8, .12), shoulder: point(-.51, .18), hip: point(.12, .2), elbow: point(-.55, .3, .1), wrist: point(-.66, .44, .12), knee: point(.45, .48, .1), ankle: point(.73, .12), foot: point(.85, .1) } : { head: point(-.8, .12), shoulder: point(-.51, .18), hip: point(.12, .2), elbow: point(-.55, .3, .1), wrist: point(-.66, .44, .12), knee: point(.42, .47, .1), ankle: point(.62, .46), foot: point(.75, .45) };
}

function placeSegment(mesh: THREE.Mesh, a: Point3, b: Point3, radius: number) {
  const start = new THREE.Vector3(...a); const end = new THREE.Vector3(...b); const delta = end.clone().sub(start);
  mesh.position.copy(start.add(end).multiplyScalar(.5));
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.clone().normalize());
  mesh.scale.set(radius / .085, Math.max(.08, delta.length() / .32), radius / .085);
}

export default function ExerciseViewer({ exercise, step, onStep }: { exercise: ExerciseId; step: number; onStep: (step: number) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const cameraState = useRef({ theta: 0.24, phi: 1.25, radius: 4.4 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const visualPose = useRef<Pose | null>(null);
  const transition = useRef<{ from: Pose; to: Pose; started: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const [loop, setLoop] = useState(false);
  const steps = views[exercise] ?? views.squat; const current = steps[step] ?? steps[0];
  const focus: string = { squat: "Piernas", "wall-pushup": "Pecho y brazos", bridge: "Glúteos y cadera", "bird-dog": "Tronco y glúteos", "dead-bug": "Tronco", "calf-raise": "Pantorrillas", "wall-slide": "Hombros", "hip-hinge": "Cadera y piernas", "knee-pushup": "Pecho y brazos", "heel-slide": "Tronco", "prone-w": "Espalda alta y hombros", "reverse-lunge": "Piernas y glúteos", "wall-sit": "Piernas", "glute-bridge-march": "Glúteos y tronco", "side-plank-knees": "Oblicuos y tronco", "prone-snow-angel": "Espalda alta y hombros", "wall-scapular": "Hombros y espalda alta", "march-in-place": "Piernas y coordinación"}[exercise];
  const hasWall = exercise === "wall-pushup" || exercise === "wall-slide" || exercise === "calf-raise" || exercise === "wall-sit" || exercise === "wall-scapular";

  useEffect(() => {
    if (!host.current) return;
    const el = host.current; const scene = new THREE.Scene(); scene.background = new THREE.Color("#edf1ec");
    const camera = new THREE.PerspectiveCamera(34, el.clientWidth / el.clientHeight, .1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false }); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); renderer.setSize(el.clientWidth, el.clientHeight); renderer.outputColorSpace = THREE.SRGBColorSpace; el.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x728273, 2)); const light = new THREE.DirectionalLight(0xffffff, 2.2); light.position.set(3, 5, 4); scene.add(light);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(2.5, 48), new THREE.MeshStandardMaterial({ color: 0xe2e8df, roughness: 1 })); floor.rotation.x = -Math.PI / 2; floor.position.y = .01; scene.add(floor);
    const model = new THREE.Group(); scene.add(model);
    const shirt = new THREE.MeshStandardMaterial({ color: 0x316654, roughness: .72 }); const shorts = new THREE.MeshStandardMaterial({ color: 0x284b3f, roughness: .78 }); const skin = new THREE.MeshStandardMaterial({ color: 0xe8b695, roughness: .7 }); const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: .85 }); const red = new THREE.MeshStandardMaterial({ color: 0xe64d45, roughness: .58, emissive: 0x5b100d, emissiveIntensity: .12 });
    const sphere = (material: THREE.Material, scale: Point3) => { const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), material); mesh.scale.set(...scale); model.add(mesh); return mesh; };
    const segment = (material: THREE.Material, radius: number) => { const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(.085, .15, 5, 10), material); model.add(mesh); return { mesh, radius }; };
    const torso = sphere(shirt, [.23, .3, .19]); const chest = sphere(shirt, [.255, .21, .195]); const pelvis = sphere(shorts, [.25, .15, .19]); const neck = sphere(skin, [.075, .11, .075]); const head = sphere(skin, [.145, .17, .14]);
    const limbPairs = [
      { a: "shoulder", b: "elbow", material: shirt, radius: .075, sides: true }, { a: "elbow", b: "wrist", material: skin, radius: .058, sides: true },
      { a: "hip", b: "knee", material: shorts, radius: .105, sides: true }, { a: "knee", b: "ankle", material: skin, radius: .073, sides: true },
    ];
    const limbs = limbPairs.flatMap(spec => [-1, 1].map(side => ({ ...spec, side, part: segment(spec.material, spec.radius) })));
    const hands = [-1, 1].map(side => { const m = sphere(skin, [.065, .045, .045]); return { side, mesh: m }; });
    const feet = [-1, 1].map(side => { const m = sphere(shoeMat, [.13, .065, .08]); return { side, mesh: m }; });
    const musclePatches: Array<{ part: MusclePart; side: number; mesh: THREE.Mesh }> = [
      ...[-1, 1].flatMap(side => [
        { part: "thigh" as MusclePart, side, mesh: sphere(red, [.085, .17, .055]) },
        { part: "calf" as MusclePart, side, mesh: sphere(red, [.065, .15, .05]) },
        { part: "arm" as MusclePart, side, mesh: sphere(red, [.065, .12, .05]) },
        { part: "shoulder" as MusclePart, side, mesh: sphere(red, [.085, .085, .055]) },
      ]),
      { part: "chest" as MusclePart, side: 1, mesh: sphere(red, [.17, .105, .035]) },
      { part: "core" as MusclePart, side: 1, mesh: sphere(red, [.105, .16, .035]) },
      { part: "glute" as MusclePart, side: 1, mesh: sphere(red, [.16, .105, .04]) },
    ];

    // Referencias espaciales: la silla se coloca detrás para la sentadilla; la pared aparece en los ejercicios que la usan.
    if (exercise === "squat") {
      const chair = new THREE.Group(); const wood = new THREE.MeshStandardMaterial({ color: 0xc49a70, roughness: .83 });
      const addBox = (w: number, h: number, d: number, x: number, y: number, z: number) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wood); m.position.set(x, y, z); chair.add(m); };
      addBox(.56, .09, .42, -.57, .52, -.3); addBox(.56, .48, .09, -.57, .82, -.49);
      for (const x of [-.8, -.34]) for (const z of [-.46, -.14]) addBox(.055, .5, .055, x, .26, z);
      model.add(chair);
    }
    if (hasWall) {
      const wall = new THREE.Group(); const wallMat = new THREE.MeshStandardMaterial({ color: 0xd5ded3, roughness: .95 }); const edgeMat = new THREE.MeshStandardMaterial({ color: 0xbac8b9, roughness: .9 });
      const panel = new THREE.Mesh(new THREE.BoxGeometry(.07, 2.05, .14), wallMat); panel.position.set(.62, 1.03, -.24); wall.add(panel);
      for (const z of [-.32, -.16]) { const trim = new THREE.Mesh(new THREE.BoxGeometry(.08, 2.05, .025), edgeMat); trim.position.set(.575, 1.03, z); wall.add(trim); }
      const skirting = new THREE.Mesh(new THREE.BoxGeometry(.1, .09, .19), edgeMat); skirting.position.set(.6, .05, -.24); wall.add(skirting); model.add(wall);
    }

    const updateModel = (p: Pose) => {
      const vec = (name: string): Point3 => p[name] ?? point(0, .5);
      const hip = vec("hip"); const shoulder = vec("shoulder"); const headP = vec("head");
      torso.position.set((hip[0] + shoulder[0]) / 2, (hip[1] + shoulder[1]) / 2, 0); torso.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(shoulder[0] - hip[0], shoulder[1] - hip[1], 0).normalize());
      chest.position.set((hip[0] + shoulder[0]) / 2, (hip[1] + shoulder[1]) / 2 + .06, 0);
      pelvis.position.set(...hip); neck.position.set(shoulder[0], shoulder[1] + .105, 0); head.position.set(...headP);
      limbs.forEach(({ a, b, side, part }) => { const pa = vec(a); const pb = vec(b); placeSegment(part.mesh, [pa[0], pa[1], pa[2] + side * .105], [pb[0], pb[1], pb[2] + side * .105], part.radius); });
      hands.forEach(({ side, mesh }) => { const w = vec("wrist"); mesh.position.set(w[0], w[1], w[2] + side * .1); });
      feet.forEach(({ side, mesh }) => { const f = vec("foot"); const a = vec("ankle"); mesh.position.set((f[0] + a[0]) / 2, (f[1] + a[1]) / 2, (f[2] + a[2]) / 2 + side * .1); mesh.rotation.z = Math.atan2(f[1] - a[1], f[0] - a[0]); });
      musclePatches.forEach(({ part, side, mesh }) => {
        const midpoint = (a: Point3, b: Point3): Point3 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
        const isRed = musclesForExercise(exercise).includes(part);
        mesh.visible = isRed;
        if (part === "thigh") { const c = midpoint(hip, vec("knee")); mesh.position.set(c[0] + .04, c[1], c[2] + side * .13); }
        else if (part === "calf") { const c = midpoint(vec("knee"), vec("ankle")); mesh.position.set(c[0] + .035, c[1], c[2] + side * .12); }
        else if (part === "arm") { const c = midpoint(shoulder, vec("elbow")); mesh.position.set(c[0], c[1], c[2] + side * .13); }
        else if (part === "shoulder") mesh.position.set(shoulder[0], shoulder[1] - .03, side * .18);
        else if (part === "chest") mesh.position.set((hip[0] + shoulder[0]) / 2 + .04, (hip[1] + shoulder[1]) / 2 + .09, .2);
        else if (part === "core") mesh.position.set((hip[0] + shoulder[0]) / 2, (hip[1] + shoulder[1]) / 2 - .04, .2);
        else mesh.position.set(hip[0] + .1, hip[1] - .04, .18);
      });
    };
    let shown = poseFor(exercise, current.pose); visualPose.current = shown; transition.current = null; updateModel(shown);
    const render = (now: number) => {
      const motion = transition.current;
      if (motion) {
        const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 460;
        const progress = duration === 0 ? 1 : Math.min(1, (now - motion.started) / duration);
        shown = mixPose(motion.from, motion.to, progress); visualPose.current = shown; updateModel(shown);
        if (progress >= 1) transition.current = null;
      }
      const { theta, phi, radius } = cameraState.current; camera.position.set(Math.sin(phi) * Math.sin(theta) * radius, Math.cos(phi) * radius + .35, Math.sin(phi) * Math.cos(theta) * radius); camera.lookAt(0, .8, 0); renderer.render(scene, camera);
    };
    renderer.setAnimationLoop(render);
    const resize = () => { if (!el.clientWidth) return; camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(el.clientWidth, el.clientHeight); };
    window.addEventListener("resize", resize);
    return () => { window.removeEventListener("resize", resize); renderer.setAnimationLoop(null); renderer.dispose(); el.removeChild(renderer.domElement); scene.traverse(o => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); if (Array.isArray(o.material)) o.material.forEach(m => m.dispose()); else o.material.dispose(); } }); };
  }, [exercise]);

  useEffect(() => { if (!loop) return; const timer = window.setTimeout(() => onStep((step + 1) % steps.length), 2400); return () => window.clearTimeout(timer); }, [loop, step, steps.length, onStep]);

  useEffect(() => {
    const target = poseFor(exercise, current.pose); const from = visualPose.current;
    if (!from) return;
    transition.current = { from: { ...from }, to: target, started: performance.now() };
  }, [exercise, current.pose]);

  return <section className="exercise-guide">
    <div className="viewer-head"><div><span className="eyebrow">GUÍA VISUAL · PASO {step + 1} DE {steps.length}</span><h3>{current.title}</h3></div><span className="camera-hint">Arrastra para girar la cámara</span></div>
    <div className="three-stage" ref={host} onPointerDown={e => { drag.current = { x: e.clientX, y: e.clientY }; setDragging(true); (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId); }} onPointerMove={e => { if (!drag.current) return; const dx = e.clientX - drag.current.x; const dy = e.clientY - drag.current.y; drag.current = { x: e.clientX, y: e.clientY }; cameraState.current.theta -= dx * .008; cameraState.current.phi = Math.max(.35, Math.min(2.3, cameraState.current.phi + dy * .008)); }} onPointerUp={() => { drag.current = null; setDragging(false); }} onPointerCancel={() => { drag.current = null; setDragging(false); }} style={{ cursor: dragging ? "grabbing" : "grab", touchAction: "none" }} aria-label="Modelo 3D; arrastra para cambiar el ángulo de cámara" />
    <div className="viewer-legend"><span className="muscle-key" aria-hidden="true" /> <span><strong>En rojo:</strong> {focus}</span>{exercise === "squat" && <span className="object-key">Silla opcional de referencia</span>}{hasWall && <span className="object-key">Pared de referencia</span>}</div>
    <p className="step-instruction">{current.instruction}</p>
    <div className="step-controls"><button className="button button-quiet" disabled={step === 0} onClick={() => onStep(step - 1)}>Anterior</button><button className="button button-quiet loop-toggle" aria-pressed={loop} onClick={() => setLoop(x => !x)}>{loop ? "Detener bucle" : "Reproducir en bucle"}</button><div className="step-dots">{steps.map((_, i) => <button aria-label={`Ir al paso ${i + 1}`} className={i === step ? "step-dot active" : "step-dot"} key={i} onClick={() => onStep(i)} />)}</div><button className="button button-dark" onClick={() => onStep((step + 1) % steps.length)}>Siguiente</button></div>
  </section>;
}
