[Taller](../../../README.es.md) · [English](../../en/02-planning/README.md)

# BRI-02 · ¿Aprobarías este plan?

El desarrollador ha incluido una prueba funcional. Léela antes de abrir el requisito. ¿Qué implementación incorrecta podría superarla?

## Revisar un plan

[al-plan-guidance](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-plan-guidance/SKILL.md) · 20 min · Testing

al-plan-guidance, en vista previa en el taller, parte de un plan de desarrollo existente. Busca prácticas aplicables y propone restricciones, riesgos y pruebas. Una restricción describe lo que debe cumplirse. La prueba indica cómo detectarías que se incumple. El borrador se conserva intacto.

**Plan existente → Requisito y guías → Restricción y prueba**

## Demostración guiada

En la ficha, Add Comment muestra un mensaje. El borrador propone un diálogo. Lee el paso 4, decide si lo aprobarías y después consulta el ticket. Imagina que el usuario escribe una nota y pulsa Cancelar.

[1 · Plan](plan.md) → [Petición](ticket.md)

- [BRIIncidentCard.Page.al · L139–143](../../../app/src/Pages/BRIIncidentCard.Page.al#L139-L143)
- [BRIIncidentCard.Page.al · L207–226](../../../app/src/Pages/BRIIncidentCard.Page.al#L207-L226)
- [BRIIncidentManagement.Codeunit.al · L52–55](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L52-L55)
- [BRIIncidentComment.Table.al · L43–43](../../../app/src/DataModel/BRIIncidentComment.Table.al#L43-L43)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/testing/ui-handlers-in-tests.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-02.mp4) · [VTT](../../../recordings/BRI-02.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

El agente encontró SubPageLink en la ficha. El vínculo ya existe. El informe fue parcial y el agente declaró que solo leyó las primeras 140 líneas de las instrucciones del arquitecto. La prueba de cancelación quedó propuesta.

</details>

## Pregunta de control

¿Qué podría pasar con la prueba actual?

- A. Podría pasar aunque Cancelar guardase otra nota.
- B. Demuestra que ningún comentario anterior ha cambiado.

## Tu ejercicio

El mismo cliente abre dos incidencias. Al añadir una nota a la primera, el historial de la segunda debe permanecer intacto. Un compañero propone verificar solo el número total de comentarios.

1. Usa dos incidencias I1 e I2 con una nota cada una. Anota sus claves, texto, tipo, autor y fecha.
2. Diseña un contraejemplo que conserve el número total esperado y deje una nota en la incidencia equivocada.
3. Redacta el paso 5 del plan para detectar ese fallo al confirmar y al cancelar. Indica qué comprobarías tras reabrir ambas fichas.

**Entrega** · Una restricción y dos pruebas en formato Dado / Cuando / Entonces. No implementes el diálogo.

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Compruebo las dos incidencias por separado.
- [ ] Comparo contenido e identidad además del total.
- [ ] Distingo el enlace de lectura de la ruta de escritura.

[Comparar con una solución](solution.md)

Un plan permite anticipar fallos. Si ya hay código, el autor de la PR necesita saber qué línea cambiar y por qué.

[Siguiente · al-code-review](../03-review/README.md)
