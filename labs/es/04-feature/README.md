[Taller](../../../README.es.md) · [English](../../en/04-feature/README.md)

# BRI-04 · ¿Quién se hace cargo de la llamada?

El turno termina y nadie quiere que dos técnicos llamen al mismo cliente. Solo hay una petición. ¿Qué tendría que garantizar la extensión?

## Diseñar una mejora

[al-feature-design](https://github.com/microsoft/BCQuality/blob/63d8cb1e909872e161bea39de2bd92a54fb92bd0/skills/al-feature-design/SKILL.md) · 20 min · Data modeling

al-feature-design es experimental. A partir de un requisito y del repositorio propone objetos AL, cambios de estado y pruebas. Examina lo que ya existe antes de diseñar. El equipo debe resolver las decisiones abiertas antes de convertir la propuesta en un plan.

**Petición del usuario → Objetos y estados → Diseño y decisiones abiertas**

## Demostración guiada

AssignIncident cambia el responsable inmediatamente y registra un comentario. Un relevo introduce un intervalo entre solicitarlo y aceptarlo. Elige una de las dos políticas y comprueba cómo cambia la propuesta.

[Petición](ticket.md)

- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentManagement.Codeunit.al · L85–97](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L85-L97)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

- A · Solo Carmen puede aceptar · [Prompt](prompt-A.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-A.mp4) · [VTT](../../../recordings/BRI-04-A.es.vtt)
- B · Puede aceptar cualquier técnico autorizado del turno · [Prompt](prompt-B.txt) · [Copilot CLI · MP4](../../../recordings/BRI-04-B.mp4) · [VTT](../../../recordings/BRI-04-B.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

En A, Bob intenta aceptar antes que Carmen. El servidor tendría que comprobar la identidad. En B, dos sesiones compiten por una petición abierta. Se propone una única transición válida. No se implementó el relevo ni se ejecutaron las pruebas.

</details>

## Pregunta de control

¿Qué demuestra hoy AssignIncident?

- A. Comprueba que el técnico exista y esté activo.
- B. Ya permite aceptar un relevo exactamente una vez.

## Tu ejercicio

Añade una condición distinta. Mientras Carmen tiene abierto el relevo, David resuelve la incidencia. Carmen pulsa Aceptar con la pantalla desactualizada.

1. Dibuja los estados del relevo y quién responde por el cliente mientras la solicitud está abierta. Decide qué hacer si nadie acepta.
2. Describe la comprobación que debe realizar el servidor al aceptar después de la resolución. Especifica qué se conserva en el historial.
3. Escribe dos secuencias con el orden inverso de confirmación. Identifica una decisión que deba tomar Soporte y una prueba pendiente.

**Entrega** · Una tabla de transiciones con estado inicial, acción, condición, nuevo estado y responsable. Añade dos pruebas y una pregunta abierta.

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Distingo asignar de aceptar.
- [ ] Incluyo una decisión del servidor ante una pantalla obsoleta.
- [ ] Separo mi política propuesta de lo que hace Barista hoy.

[Comparar con una solución](solution.md)

Elige una decisión de tu propia extensión. Escribe qué sabes, qué fuente puedes abrir y qué comprobación sigue pendiente.

[Volver al inicio](../../../README.es.md)
