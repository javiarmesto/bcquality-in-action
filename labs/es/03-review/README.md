[Taller](../../../README.es.md) · [English](../../en/03-review/README.md)

# BRI-03 · ¿Bloquearías esta PR de cinco líneas?

Una solicitud de incorporación de código (PR) propone dónde guardar una clave de API. ¿Qué puedes demostrar leyendo el cambio?

## Revisar el código

[al-code-review](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/skills/al-code-review/SKILL.md) · 15 min · Security

al-code-review contrasta archivos AL o los cambios de una PR con reglas de BCQuality. Delimita el dominio para que el informe sea interpretable. Un hallazgo útil señala la línea, el riesgo, la regla y una corrección. La prioridad necesita una justificación.

**Diff de la PR → Regla de Security → Comentario verificable**

## Demostración guiada

El diff muestra las líneas añadidas respecto a main. La tabla de configuración ya tenía un campo de serie. La PR añade otro para una credencial. Busca en el cambio un valor de clave real y distingue el riesgo futuro de un incidente ocurrido.

[Petición](ticket.md) · [Diff](../../BRI-03.diff)

- [BRISalesSetupExt.TableExt.al · L1–12](../../../app/src/DataModel/BRISalesSetupExt.TableExt.al#L1-L12)
- [Artículo de referencia](https://github.com/microsoft/BCQuality/blob/f42e4585f2c1e88b7e6aca5725e2979cc1b25ba7/microsoft/knowledge/security/secrets-isolated-storage.md)

- [Prompt](prompt.txt) · [Copilot CLI · MP4](../../../recordings/BRI-03.mp4) · [VTT](../../../recordings/BRI-03.es.vtt)

Abre los archivos en el orden indicado. Usa el prompt en una sesión nueva o sigue la grabación.

<details><summary>Qué ocurrió en el ensayo</summary>

El agente desaconsejó guardar la clave en Text[250]. También dijo que la tabla 311 era global. Javier aportó los datos de los símbolos de BC 29 y el agente rectificó el alcance. Esa comprobación vino del ponente.

</details>

## Pregunta de control

¿Qué muestra el diff?

- A. Una clave real ha quedado expuesta.
- B. Se propone un campo de texto para una clave futura.

## Tu ejercicio

El autor responde que ocultará el campo en la página, conservará CustomerContent y dejará que la cola de proyectos lo lea. Redacta la segunda revisión.

1. Localiza el campo en el archivo propuesto y explica qué protege cada cambio sugerido.
2. Distingue dos modelos. Cada empresa puede usar su propia cuenta o todas pueden compartir una. Explica qué dato pedirías al proveedor.
3. Propón una prueba de aislamiento con dos empresas, dos valores ficticios y una sesión en segundo plano. No envíes peticiones externas.

**Entrega** · Un comentario de PR de hasta 100 palabras con decisión, línea, fuente, alternativa y pregunta abierta. Añade la prueba por separado.

Antes de mirar la solución, trabaja en papel o en una copia de [worksheet.md](worksheet.md).

- [ ] Identifico el campo y el riesgo sin afirmar que hubo una filtración.
- [ ] Distingo clasificación, almacenamiento y ámbito.
- [ ] La prueba comprueba qué recupera el proceso sin mostrar secretos.

[Comparar con una solución](solution.md)

Una conclusión correcta puede incluir una suposición equivocada. En el siguiente laboratorio decidiremos qué hacer antes de que exista código nuevo.

[Siguiente · al-feature-design](../04-feature/README.md)
