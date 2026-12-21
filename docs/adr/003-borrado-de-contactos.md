# ADR-003: Borrado de contactos

Estado: Aceptado · 21/12/2026

## Contexto
En un CRM, borrar un contacto de verdad elimina también su historial (conversaciones y
mensajes), que puede ser necesario consultar más adelante. A la vez, hay casos en los que
la ley obliga a eliminar los datos de forma definitiva (derecho de supresión, RGPD).

## Opciones consideradas
### A. Solo borrado real (DELETE + ON DELETE CASCADE)
+ Simple: los datos borrados desaparecen y ninguna consulta tiene que filtrarlos.
− Se pierde el historial de forma irreversible.

### B. Borrado lógico con deleted_at solo en contacts
+ Se conserva el historial; se puede recuperar un contacto.
+ Las conversaciones y mensajes quedan ocultos porque cuelgan del contacto: el hecho
  "está borrado" vive en un solo lugar.
− Todas las consultas deben filtrar los contactos borrados.

### C. Borrado lógico marcando también conversaciones y mensajes
− Repite el mismo hecho en varias tablas (redundancia): si una marca no se actualiza,
  los datos se contradicen.

## Decisión
Opción B. Conserva el historial sin redundancia. El borrado real (A) se mantiene
disponible para cuando la ley lo exija, apoyado en los ON DELETE CASCADE del esquema.

## Consecuencias
+ El historial de un contacto borrado se conserva y puede recuperarse.
+ El hecho "contacto borrado" vive solo en contacts.deleted_at.
− Todas las consultas de contactos, conversaciones y mensajes deben filtrar
  deleted_at IS NULL. Si se olvida, aparecen datos "fantasma".
− El contador de no leídos también debe filtrarlo (caso de prueba en el seed: Elena;
  contador esperado = 3, si da 4 hay un bug).
− Volver a crear un contacto con el email de uno borrado choca con el UNIQUE de email.
  Habrá que decidir si se restaura el borrado o si el UNIQUE debe ignorar los borrados.
− El borrado real (RGPD) elimina en cascada contacto, conversaciones, mensajes y
  asociaciones con etiquetas.