[Taller](../../../README.es.md) · [English](../../en/01-knowledge/README.md)

# BRI-01 · ¿Qué cuenta «Mis incidencias abiertas»?

Una regla puede explicar un campo sin decirte qué valor recibe en una sesión. ¿Dónde termina la documentación y empieza la investigación del código?

## Consultar una regla

[al-knowledge](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-knowledge/SKILL.md) · 15 min · Privacy

al-knowledge busca una respuesta en los artículos de BCQuality. Pide la referencia y lee su alcance. Si el agente no encuentra una fuente que responda, conserva esa incertidumbre. Una cita sobre clasificación de datos no prueba el valor de un filtro.

**Pregunta sobre AL → Artículo aplicable → Cita y límite de la respuesta**

## Demostración guiada

David resuelve una incidencia y el contador no baja. Un FlowField calcula el valor mediante CalcFormula. Un FlowFilter permite pasarle un criterio temporal. Sigue las dos condiciones por separado. Primero lee los estados que excluye la fórmula. Después busca quién asigna el filtro antes de CalcFields.

[Petición](ticket.md)

- [BRIIncidentCue.Table.al · L13–19](../../../app/src/DataModel/BRIIncidentCue.Table.al#L13-L19)
- [BRIIncidentActivities.Page.al · L70–84](../../../app/src/Pages/BRIIncidentActivities.Page.al#L70-L84)
- [BRIIncidentCue.Table.al · L34–38](../../../app/src/DataModel/BRIIncidentCue.Table.al#L34-L38)
- [BRIIncidentStatus.Enum.al · L6–12](../../../app/src/DataModel/BRIIncidentStatus.Enum.al#L6-L12)
- [BRIIncident.Table.al · L95–100](../../../app/src/DataModel/BRIIncident.Table.al#L95-L100)
- [BRISupportTechnician.Table.al · L10–36](../../../app/src/DataModel/BRISupportTechnician.Table.al#L10-L36)
- [BRIIncidentList.Page.al · L66–71](../../../app/src/Pages/BRIIncidentList.Page.al#L66-L71)
- [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-01.mp4) · [VTT](../../../recordings/BRI-01.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

El primer intento no obtuvo una cita sobre el filtro efectivo. Al preguntar por DataClassification apareció un artículo de Privacy. La lectura del código aporta el resto. No se reprodujo el caso en la sesión de David.

</details>

## Pregunta de control

¿Qué permite justificar la guía de Privacy?

- A. Que David ve solo sus incidencias.
- B. Que un FlowFilter se clasifica como SystemMetadata.

## Tu ejercicio

Ahora revisa otro indicador. Soporte quiere que «Unassigned Incidents» incluya todas las incidencias sin técnico que todavía requieren atención, incluidas las pendientes internas.

[BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26)

1. Construye cuatro casos con estado y técnico. Incluye New sin asignar, Pending Internal sin asignar, New asignada y Closed sin asignar.
2. Para cada caso indica si lo espera Soporte y si lo cuenta hoy la fórmula. Señala la línea que explica la diferencia.
3. Diseña la comprobación al abrir el indicador. Compara los identificadores de la lista con los del contador y explica qué no has verificado.

**Entrega** · Una tabla de cuatro filas y una prueba de navegación. Etiqueta cada conclusión como artículo, lectura de AL o prueba pendiente.

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Distingo el estado del técnico.
- [ ] Puedo citar la condición que excluye un registro válido.
- [ ] No atribuyo un resultado de sesión a una lectura estática.

[Comparar con una solución](solution.md)

Hemos localizado una diferencia entre el requisito y la fórmula. ¿Cómo la detectaríamos si el cambio aún estuviera escrito en un plan?

[Siguiente · al-plan-guidance](../02-planning/README.md)
