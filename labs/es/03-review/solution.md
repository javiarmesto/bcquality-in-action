# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

## Una solución posible

Pediría cambios en BRISalesSetupExt.TableExt.al, línea 11 del diff nuevo, campo 50901. Ocultar un campo solo modifica la interfaz. CustomerContent clasifica el dato. La guía de Security indica que el secreto debe ir en IsolatedStorage. ¿La cuenta pertenece a una empresa o a todas? Elegiría el ámbito después de acordarlo.

Para cuentas separadas, prepara valores ficticios distintos en A y B y comprueba por comparación interna que la sesión de fondo de A solo recupera el de A. Repite en B. Registra solo coincidencia o fallo. Para una cuenta común documenta quién puede compartirla y comprueba que la rotación tenga el alcance acordado. La prueba requiere una implementación futura.

Respuesta a la pregunta de control · **B**. El nombre y el tipo evidencian un riesgo de diseño. El diff no contiene una credencial.

Evidencia · [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12) · [Security](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

[Volver](README.md)
