# Requisitos de FitMode

## Objetivo
FitMode es una app web en español, pensada para móvil, para que Sebastián (14) y Jerónimo (12) puedan seguir en casa un mes inicial de ejercicio con instrucciones claras y constancia. Los datos personales y el progreso se guardan localmente en el dispositivo y se pueden exportar e importar a mano.

## Usuarios y seguridad
- Mostrar a Sebastián y Jerónimo en perfiles separados y, en la vista principal, uno al lado del otro cuando haya espacio.
- No pedir fecha de nacimiento, talla ni peso. No calcular IMC, calorías ingeridas/gastadas ni metas corporales. No prometer marcación o hipertrofia garantizada ni indicar dietas/suplementos.
- Usar ejercicios de peso corporal y alternativas sencillas sin material especial. Una silla solo se usa si es estable y un adulto la revisa.
- Proponer cuatro semanas (28–30 días) de sesiones full body realmente variadas: combinaciones no repetidas durante el ciclo y selección distinta para cada hermano en sus días compartidos. Sebastián: tres sesiones no consecutivas (lunes/miércoles/viernes); Jerónimo: dos sesiones compartidas lunes/viernes, con carga de piernas moderada según fútbol y recuperación. Dosis inicial conservadora y progresión pequeña solo tras una sesión reciente fácil/adecuada. No exigir recuperar sesiones perdidas.
- Las repeticiones, segundos y minutos mostrados son referencias, no techos ni cuotas obligatorias. Permitir anotar lo que realmente se hizo (por encima o debajo de la sugerencia) sin fomentar el fallo; parar si se deteriora la técnica, hay dolor, mareo o malestar.
- Incluir una preparación dinámica antes de las rutinas y una vuelta a la calma/estiramiento después, con videos YouTube integrados: sugerencia de calentamiento sin equipo y el video de estiramiento elegido por el usuario. Permitir guardar enlaces YouTube propios por perfil, de forma local y exportable. No obligar a seguir un movimiento incómodo; parar ante dolor, mareo o malestar y avisar a un adulto.
- Si Jerónimo retoma fútbol, una práctica cuenta como actividad del día; no sumar una sesión de fuerza intensa ese mismo día por defecto.

## Entrenamiento
- Calendario dinámico de 30 días con día actual, semana del ciclo, sesiones individuales y recuperación. Cada día se puede seleccionar para consultar la rutina prevista de cada perfil; desde cada ejercicio se abre su guía paso a paso.
- Sebastián entrena lunes/miércoles/viernes y Jerónimo lunes/viernes para compartir dos días de rutina; sus selecciones de ejercicios deben ser visiblemente distintas, incluso en las sesiones compartidas, y el modo «Entrenar juntos» las presenta en paneles paralelos, cada uno con contador, descanso, preparación, vuelta a la calma y registro propios. Si Jerónimo marca fútbol, no se le suma fuerza ese día.
- Variantes para principiantes, aproximadamente 6–10 repeticiones controladas al inicio y 1 serie; hasta 2 series con descanso suficiente solo tras buena respuesta reciente. El contador registra cantidades reales sin límite en la dosis prescrita, que es orientativa. Evitar máximos, fallo muscular y pruebas competitivas.
- Cada ejercicio ofrece instrucciones por pasos y un personaje 3D procedimental de cuerpo completo, con torso y extremidades volumétricas, posturas comprensibles y cámara ajustable con ratón o tacto.
- Mostrar GIFs de una misma biblioteca cuando la demostración coincida con el ejercicio y sus condiciones de uso permitan integrarlos; mantener el modelo 3D y sus instrucciones para todos los ejercicios, incluidos los que no tienen GIF.
- La guía anima suavemente transiciones interpoladas, permite bucle consecutivo con limpieza de temporizadores y respeta prefers-reduced-motion sin reiniciar la cámara; marca zonas trabajadas e incluye referencias de pared/silla cuando orientan.
- La pestaña «Ejercicios» reúne cada movimiento único incluido en las rutinas, permite buscar por nombre, zona trabajada o instrucciones, muestra los pasos y abre la animación 3D existente.
- Modo de sesión sin salir de la página: repeticiones o tiempo ajustables por serie, temporizador de descanso y controles de anterior, siguiente, pausa y terminar. Guardar en cada sesión los resultados reales junto con la sugerencia de referencia.
- Música instrumental opcional en loop con controles de reproducción y volumen.

## Seguimiento y pulsera
- Guardar finalización, persona, fecha, cantidades reales por ejercicio y serie, duración de la sesión y sensación (fácil, adecuada, difícil) en el navegador; incluirlas en historial, exportación y prompt local.
- Meta general de movimiento: usar la recomendación pública para la edad como orientación de actividad total diaria, no como cuota ni límite. Permitir registrar manualmente más de 60 minutos activos, pasos y pausas usando Mi Fitness como referencia.
- No mostrar una meta de calorías ni interpretar el pulso, SpO₂, sueño o estrés como diagnóstico. La app no se conecta directamente a la pulsera.
- No asignar un número universal de pasos a menores sin conocer su promedio; comenzar mostrando el dato que la pulsera ya indica y permitir marcarlo manualmente.

## Datos y mejoras
- Exportar un JSON descargable e importar una copia JSON generada por la app en otro dispositivo.
- Generar un prompt local, listo para copiar y pegar en un chat, que resuma sesiones, sensaciones y dificultades sin incluir peso, talla o datos médicos privados.
- No enviar registros a un servidor ni activar una API de IA de pago en segundo plano.

## Interfaz
- Diseño ligero, minimalista, con contenido principal comprensible para dos adolescentes.
- En portada, sesiones de ambos perfiles lado a lado cuando hay espacio; el modo de entrenamiento compartido usa paneles en paralelo en pantallas amplias y apilados verticalmente en móvil para conservar texto y controles legibles, con contadores y descansos independientes.
- Mantener la sesión y los temporizadores dentro de la página. La navegación incluye Hoy, Plan · 30 días, Ejercicios, Progreso y Pulsera.

## Criterios de aceptación
1. La portada calcula y etiqueta correctamente la fecha local y muestra ambas rutinas del día.
2. El calendario abarca 30 días y distingue cuatro microciclos; ninguna combinación de cinco ejercicios se repite en las 20 sesiones y, en días compartidos, los perfiles tienen como máximo dos ejercicios en común. Al seleccionar un día muestra la rutina propia o el aviso de recuperación.
3. La biblioteca lista todos los ejercicios únicos de las rutinas, filtra por texto y muestra instrucciones; donde haya GIF con licencia y correspondencia exacta, lo presenta junto a la guía 3D por pasos, que sigue disponible para todos.
4. Se puede abrir una guía con cuerpo completo, cambiar pasos con una transición visible, rotar la cámara y leer una instrucción concreta en cada posición; la zona trabajada aparece en rojo y hay referencias visuales de pared/silla cuando corresponda.
5. Antes de cada sesión aparece preparación con video YouTube y opción de enlace propio; al terminar los ejercicios aparece estiramiento final con el video elegido por el usuario y opción de omitir.
6. La sesión permite contar repeticiones o segundos sin toparlos en la sugerencia; conserva los valores reales por serie en el historial y la exportación. Gestiona descanso, pausa y finalización independiente por hermano.
7. Música silenciada por defecto y controlable por el usuario.
8. El progreso y los enlaces propios permanecen después de recargar y pueden exportarse/importarse entre dispositivos.
9. La meta de pasos/calorías no se presenta como requisito médico o estético; dolor o malestar detienen la rutina.
10. Sin conexión o datos de cuenta, la app sigue siendo funcional como app local, con enlaces externos opcionales.
