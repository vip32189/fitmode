# Arquitectura y dirección visual de FitMode

## Producto
Aplicación web React/Vite de una sola página. Se ejecuta en el navegador, en español y prioriza móvil. No necesita cuenta, backend, base de datos ni almacenamiento en nube: plan, configuración y registros se guardan en `localStorage`. La exportación/importación JSON cubre la migración manual entre dispositivos.

## Diseño

**Movimiento visual:** editorial minimalista de bienestar, con superficies cálidas y acentos deportivos.

**Principios:** instrucciones concretas antes que jerga; cuatro semanas de combinaciones full body no repetidas y perfiles visiblemente distintos; frecuencia distinta según fútbol y recuperación; calentamiento y vuelta a la calma integrados; progreso visible sin comparación entre hermanos; controles grandes y accesibles.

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
- `client/src/components/WorkoutRunner.tsx`: secuencia de preparación, ejercicios, vuelta a la calma y cierre; dosis orientativas, repetición/tiempo real por serie y descansos.
- `client/src/components/WorkoutPrimer.tsx`: video YouTube de calentamiento/estiramiento, enlace externo y personalización validada por perfil.
- `client/src/lib/plan.ts`: cuatro microciclos del mes, agenda individual con dos días compartidos (Sebastián lunes/miércoles/viernes; Jerónimo lunes/viernes), 18 movimientos domésticos, combinaciones full body no repetidas y progresión prudente.
- `client/src/lib/storage.ts`: validación, persistencia de resultados reales por serie, exportación/importación y generación local del resumen/prompt.
- `client/src/index.css`: sistema visual responsive.
- `public/manus-routes.json`: manifiesto requerido para la ruta raíz.
- `public/audio/fitmode-loop.mp3`: pista generada para reproducción opcional en loop.

## Tecnología y datos
React 19, TypeScript, Vite y Three.js. Estado local tipado, con versión de esquema para las importaciones. `localStorage` solo contiene preferencias y registros que el usuario introduzca. Los errores de almacenamiento/importación se muestran sin borrar datos previos. No se hacen peticiones a modelos de IA desde la aplicación; el “prompt de progreso” se genera localmente para pegarlo manualmente en el chat.

## Operación y límites
La vista previa usa el servidor estático ya configurado. No se activa publicación automática. Conexión a GitHub queda sujeta al flujo de transferencia gestionada y la confirmación de propiedad del repositorio; no se reescribe su historial.


## Entrenamiento juvenil y animaciones (diciembre 2026)

El catálogo y las rutinas se definen en `client/src/lib/plan.ts`. La progresión no se deduce solo del número de semana: requiere una sensación fácil/adecuada registrada en los últimos diez días; la molestia/dificultad no incrementan volumen y no hay recuperación de sesiones omitidas. El movimiento `prone-w` es únicamente control ligero sin anclajes; no se presenta como sustituto de una tracción progresiva. `ExerciseViewer` gestiona el modo de bucle con temporizador cancelable y las poses se interpolan; con `prefers-reduced-motion` el render final es inmediato.

## Programación y medios de demostración (diciembre 2026)

`plan.ts` contiene cuatro bloques semanales con 20 combinaciones full body no repetidas y agendas individuales: tres sesiones no consecutivas para Sebastián y dos para Jerónimo, complementarias al fútbol. En lunes/viernes las rutinas comparten como máximo dos movimientos. El catálogo amplía variantes de peso corporal, suelo y pared sin añadir remos con mesas/puertas ni otros anclajes improvisados; sin banda o barra segura, la limitación de tracción se explica con honestidad. Las cargas o series no aumentan por avanzar de semana: una pequeña progresión exige respuesta reciente fácil/adecuada.

`ExerciseDemoGif.tsx` muestra únicamente GIFs cuyo movimiento coincide con el ejercicio (sentadilla con pausa, dead bug y bird-dog), alojados en la colección gratuita de Gym Motion: https://gymmotion.com/free-animations/. La página del proveedor declara una licencia gratuita para uso personal/comercial en una marca, incluyendo sitios web y apps, sin atribución requerida; no permite revender ni redistribuir los archivos como una biblioteca de recursos. FitMode integra los GIFs como demostración, cita la fuente y mantiene el modelo 3D como guía principal y fallback cuando la red o la fuente no carga. Para movimientos sin GIF se conserva exclusivamente la guía 3D propia.

## Registro real de ejecución (diciembre 2026)

El contador de `WorkoutRunner.tsx` distingue repeticiones de segundos, permite incrementar por encima de la sugerencia y no obliga a alcanzar una cifra para continuar. Los valores se conservan por serie dentro de cada sesión como `exerciseResults` en `storage.ts`, junto con la sugerencia de referencia; el historial, la exportación JSON y el prompt local los presentan. El esquema local 1 mantiene compatibilidad porque este campo es opcional y los registros previos siguen siendo válidos. Las cantidades no provocan progresión automática: la siguiente dosis sigue dependiendo de sensación reciente, técnica y seguridad. Los minutos activos se introducen manualmente hasta el máximo físico de 1.440 minutos diarios; 60 es una referencia de movimiento total, no un techo ni una obligación.

`TeamWorkoutRunner.tsx` contiene dos instancias independientes de `WorkoutRunner` en un diseño paralelo responsive. Cada hermano conserva su ejercicio, guía, temporizador, sensación y guardado propios; guardar el panel de uno no cierra ni modifica el otro. La acción se ofrece cuando ambos tienen sesión programada y desaparece si Jerónimo marca fútbol ese día. El calendario comparte lunes/viernes, con una sesión adicional individual de Sebastián el miércoles.

`WorkoutRunner` comienza en `WorkoutPrimer` con una preparación dinámica (video MadFit, de 6:37, sin equipo) y muestra la vuelta a la calma tras el último ejercicio. La opción de estiramiento por defecto es el video de Gym Virtual suministrado por el usuario (11:47). Los enlaces personales se validan como URLs de YouTube, se guardan en el `FitData` local por perfil y viajan en exportación/importación; solo se incrusta el ID validado en `youtube-nocookie.com`. Los videos se reproducen bajo demanda, pueden omitirse y no sustituyen instrucciones de seguridad. La selección sigue la distinción de NSCA entre calentamiento dinámico y estiramiento: https://www.nsca.com/education/articles/kinetic-select/introduction-to-dynamic-warm-up/.
