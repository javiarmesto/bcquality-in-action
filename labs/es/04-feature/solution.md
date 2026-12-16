# BRI-04 · ¿Quién se hace cargo de la llamada?

## Una solución posible

Una política posible mantiene a David como responsable mientras el relevo está abierto. Al resolver, la petición pasa a Cancelled. Al aceptar, el servidor relee los estados y comprueba identidad y autorización dentro de la transición. Un intento tardío debe informar de la resolución sin cambiar la asignación ni registrar una aceptación.

Si Carmen acepta primero, hay una aceptación y un cambio de responsable. La resolución posterior debe reevaluar los permisos y conservar el orden del historial. Si nadie responde, propondría un plazo y una escalada al supervisor. Soporte debe aprobar el plazo y la política. La guía de tablas dependientes solo ayuda a discutir el ciclo de vida de un posible historial. No decide la concurrencia.

Respuesta a la pregunta de control · **A**. La asignación actual no modela una petición abierta con aceptación.

Evidencia · [BRIIncidentManagement.Codeunit.al · L33–50](../../../app/src/Logic/BRIIncidentManagement.Codeunit.al#L33-L50) · [Data modeling](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/data-modeling/owning-table-must-delete-dependents-in-ondelete.md)

[Volver](README.md)
