# Arquitectura y dirección visual de FitMode

## Producto
Aplicación web React/Vite de una sola página. Se ejecuta en el navegador, en español y prioriza móvil. No necesita cuenta, backend, base de datos ni almacenamiento en nube: plan, configuración y registros se guardan en `localStorage`. La exportación/importación JSON cubre la migración manual entre dispositivos.

## Diseño

**Movimiento visual:** editorial minimalista de bienestar, con superficies cálidas y acentos deportivos.

**Principios:** instrucciones concretas antes que jerga; sesiones cortas y separadas; progreso visible sin comparación entre hermanos; controles grandes y accesibles.

**Color:** fondo marfil claro, texto carbón, verde pino para acciones principales y acento cítrico suave para actividad. Contraste suficiente para leer a simple vista. El color no codifica dificultad por sí solo.

**Diseño de página:** cabecera delgada con fecha, navegación por pestañas y contenido en bloques asimétricos. Las dos fichas de entrenamiento ocupan columnas paralelas en escritorio; en móvil se apilan. El estado de hoy aparece antes que calendario y detalles.

**Elementos distintivos:** marcas de series tipo puntos, tarjetas con número de paso prominente y una insignia discreta “FitMode juntos”.

**Interacción:** una acción principal por tarjeta. La guía se recorre paso por paso con anterior/siguiente, y el temporizador continúa desde la misma pantalla. La música requiere acción explícita de reproducción.

**Animación:** personaje procedimental de Three.js con torso, pelvis, cuello, cabeza, manos, pies y extremidades con volumen; poses interpoladas suavemente entre pasos sin reconstruir el renderer ni reiniciar la cámara. La región muscular enfocada se resalta en rojo con una leyenda textual. Se dibujan una pared o silla de referencia cuando el ejercicio las usa. Respetar `prefers-reduced-motion`.

**Tipografía:** sistema sans-serif local del sistema, con jerarquía por tamaño y peso. Evitar depender de Google Fonts o red externa.

**Esencia de marca:** entrenador casero para dos hermanos que explica antes de exigir; claro, amable y constante.

**Voz:** frases sencillas, directas y animadoras, sin hablar de cuerpos perfectos. Ejemplos: “Hoy cuenta con empezar.” y “Si duele, paras y avisas a un adulto.”

**Marca:** logotipo tipográfico FitMode con símbolo geométrico de dos barras paralelas que se unen. Color de marca verde pino.

## Estructura funcional
- `client/src/pages/Home.tsx`: portada Hoy y módulos de sesión.
- El calendario de 30 días se mantiene en `Home.tsx`: cada fecha seleccionable muestra las dosis por perfil y enlaza los ejercicios con su guía existente.
- La pestaña «Ejercicios» usa `client/src/components/ExerciseLibrary.tsx`: recopila los movimientos únicos del catálogo canónico de rutinas, busca en nombre, zona e instrucciones, presenta los pasos y solicita la guía compartida al seleccionar un movimiento.
- `client/src/components/ExerciseViewer.tsx`: modelo corporal Three.js, interpolación de poses, resaltado muscular rojo, referencias espaciales, controles de cámara, pasos e instrucciones.
- `client/src/components/WorkoutRunner.tsx`: secuencia, repeticiones/tiempos y descansos.
- `client/src/lib/plan.ts`: calendario de 30 días, progresión por semana, catálogo único derivado de las rutinas y prescripciones.
- `client/src/lib/storage.ts`: validación, persistencia, exportación/importación y generación local del resumen/prompt.
- `client/src/index.css`: sistema visual responsive.
- `public/manus-routes.json`: manifiesto requerido para la ruta raíz.
- `public/audio/fitmode-loop.mp3`: pista generada para reproducción opcional en loop.

## Tecnología y datos
React 19, TypeScript, Vite y Three.js. Estado local tipado, con versión de esquema para las importaciones. `localStorage` solo contiene preferencias y registros que el usuario introduzca. Los errores de almacenamiento/importación se muestran sin borrar datos previos. No se hacen peticiones a modelos de IA desde la aplicación; el “prompt de progreso” se genera localmente para pegarlo manualmente en el chat.

## Operación y límites
La vista previa usa el servidor estático ya configurado. No se activa publicación automática. Conexión a GitHub queda sujeta al flujo de transferencia gestionada y la confirmación de propiedad del repositorio; no se reescribe su historial.


## Entrenamiento juvenil y animaciones (diciembre 2026)

El catálogo y las tres rutinas se definen en `client/src/lib/plan.ts`. La progresión no se deduce solo del número de semana: requiere una sensación fácil/adecuada registrada en los últimos diez días; la molestia/dificultad no incrementan volumen y no hay recuperación de sesiones omitidas. El movimiento `prone-w` es únicamente control ligero sin anclajes; no se presenta como sustituto de una tracción progresiva. `ExerciseViewer` gestiona el modo de bucle con temporizador cancelable y las poses se interpolan; con `prefers-reduced-motion` el render final es inmediato.
