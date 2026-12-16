# BRI-01 · ¿Qué cuenta «Mis incidencias abiertas»?

## Una solución posible

New sin técnico entra con ambos criterios. Pending Internal sin técnico debería entrar, pero Status = const(New) lo excluye. New con técnico y Closed sin técnico quedan fuera en ambos casos. En estos cuatro datos sintéticos, la predicción es 1 frente a 2.

El artículo de Privacy aclara la clasificación y la vida temporal del filtro. El desacuerdo de estados se deduce de la tabla 50904. Para validar la navegación abriría el indicador en una empresa de pruebas y compararía los números de incidencia, sin asumir qué vista se activa.

Respuesta a la pregunta de control · **B**. La identidad efectiva se investiga en AL y en la sesión. La clasificación sí está documentada.

Evidencia · [BRIIncidentCue.Table.al · L20–26](../../../app/src/DataModel/BRIIncidentCue.Table.al#L20-L26) · [Privacy](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/privacy/flowfield-flowfilter-classification-systemmetadata.md)

[Volver](README.md)
