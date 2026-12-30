# Requisitos de FitMode

## Objetivo
FitMode es una app web en español, pensada para móvil, para que Sebastián (14) y Jerónimo (12) puedan seguir en casa un mes inicial de ejercicio con instrucciones claras y constancia. Los datos personales y el progreso se guardan localmente en el dispositivo y se pueden exportar e importar a mano.

## Usuarios y seguridad
- Mostrar a Sebastián y Jerónimo en perfiles separados y, en la vista principal, uno al lado del otro cuando haya espacio.
- No pedir fecha de nacimiento, talla ni peso. No calcular IMC, calorías ingeridas/gastadas ni metas corporales. No prometer marcación o hipertrofia garantizada ni indicar dietas/suplementos.
- Usar ejercicios de peso corporal y alternativas sencillas sin material especial. Una silla solo se usa si es estable y un adulto la revisa.
- Proponer tres sesiones de fuerza semanales no consecutivas, con dosis inicial conservadora y progresión pequeña solo tras una sesión reciente fácil/adecuada. No exigir cumplir sesiones perdidas; ajustar por fútbol y recuperación.
- Incluir calentamiento, descansos, vuelta a la calma, señal visible de parar ante dolor, mareo o malestar y aviso a un adulto.
- Si Jerónimo retoma fútbol, una práctica cuenta como actividad del día; no sumar una sesión de fuerza intensa ese mismo día por defecto.

## Entrenamiento
- Calendario dinámico de 30 días con día actual, sesiones y recuperación. Cada día se puede seleccionar para consultar la rutina prevista de cada perfil; desde cada ejercicio se abre su guía paso a paso.
- Tres días de fuerza semanales separados por al menos un día (propuesta inicial: lunes, miércoles y viernes), con recuperación/actividad cotidiana los demás días.
- Variantes para principiantes, aproximadamente 6–10 repeticiones controladas al inicio y 1 serie; hasta 2 series con descanso suficiente solo tras buena respuesta reciente. Evitar máximos, fallo muscular y pruebas competitivas.
- Cada ejercicio ofrece instrucciones por pasos y un personaje 3D procedimental de cuerpo completo, con torso y extremidades volumétricas, posturas comprensibles y cámara ajustable con ratón o tacto.
- La guía anima suavemente transiciones interpoladas, permite bucle consecutivo con limpieza de temporizadores y respeta prefers-reduced-motion sin reiniciar la cámara; marca zonas trabajadas e incluye referencias de pared/silla cuando orientan.
- La pestaña «Ejercicios» reúne cada movimiento único incluido en las rutinas, permite buscar por nombre, zona trabajada o instrucciones, muestra los pasos y abre la animación 3D existente.
- Modo de sesión sin salir de la página: repeticiones o tiempo, temporizador de descanso y controles de anterior, siguiente, pausa y terminar.
- Música instrumental opcional en loop con controles de reproducción y volumen.

## Seguimiento y pulsera
- Guardar finalización, persona, fecha, ejercicio/serie y sensación (fácil, adecuada, difícil) en el navegador.
- Meta general de movimiento: usar la recomendación pública para la edad como orientación de actividad total diaria, no como cuota de entrenamiento de fuerza. Permitir marcar manualmente minutos activos, pasos y pausas usando Mi Fitness como referencia.
- No mostrar una meta de calorías ni interpretar el pulso, SpO₂, sueño o estrés como diagnóstico. La app no se conecta directamente a la pulsera.
- No asignar un número universal de pasos a menores sin conocer su promedio; comenzar mostrando el dato que la pulsera ya indica y permitir marcarlo manualmente.

## Datos y mejoras
- Exportar un JSON descargable e importar una copia JSON generada por la app en otro dispositivo.
- Generar un prompt local, listo para copiar y pegar en un chat, que resuma sesiones, sensaciones y dificultades sin incluir peso, talla o datos médicos privados.
- No enviar registros a un servidor ni activar una API de IA de pago en segundo plano.

## Interfaz
- Diseño ligero, minimalista, con contenido principal comprensible para dos adolescentes.
- En escritorio, sesiones de ambos perfiles lado a lado; en móvil, apiladas con separación clara.
- Mantener la sesión y los temporizadores dentro de la página. La navegación incluye Hoy, Plan · 30 días, Ejercicios, Progreso y Pulsera.

## Criterios de aceptación
1. La portada calcula y etiqueta correctamente la fecha local y muestra ambas rutinas del día.
2. El calendario abarca 30 días, agenda tres sesiones semanales separadas y al seleccionar un día muestra la lista dosificada de ejercicios para cada perfil o el aviso de recuperación.
3. La biblioteca lista todos los ejercicios únicos de las rutinas, filtra por texto y muestra instrucciones; cada ejercicio abre su animación 3D por pasos.
4. Se puede abrir una guía con cuerpo completo, cambiar pasos con una transición visible, rotar la cámara y leer una instrucción concreta en cada posición; la zona trabajada aparece en rojo y hay referencias visuales de pared/silla cuando corresponda.
5. La sesión permite contar/revisar repeticiones o tiempo y gestionar descanso, pausa y finalización.
6. Música silenciada por defecto y controlable por el usuario.
7. El progreso permanece después de recargar, y la exportación/importación mueve los datos entre dispositivos.
8. La meta de pasos/calorías no se presenta como requisito médico o estético; dolor o malestar detienen la rutina.
9. Sin conexión o datos de cuenta, la app sigue siendo funcional como app local.
