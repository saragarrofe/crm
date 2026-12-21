# ADR-002: Modelado de etiquetas de contactos

Estado: Aceptado · 21/12/2026

## Contexto
El mini-CRM debe poder guardar para cada contacto sus etiquetas asociadas para ser
fáciles de buscar, encontrar y añadir y/o eliminar.
Cada etiqueta tiene su propio valor, datos, color y cada contacto puede tener más de una etiqueta dado que las crea el usuario, por lo que deben constituir una entidad a parte y no solo una propiedad más del contacto para que sea fácil de buscar y de iterar. 

## Opciones consideradas
### A. Array de etiquetas en contacts
+ Facilidad al añadir etiquetas a un array. Modelo inicial más sencillo: no requiere una tabla de asociaciones.
− Mayor coste de búsqueda y rendimiento de filtrado por etiquetas.
− Renombrar o actualizar una etiqueta obliga a tocar todos los contactos

### B. Tablas tags + contact_tags
+ Separación de responsabilidades. Facilidad para aumentar la tabla tags sin necesidad de tocar el contacto asociado
+ Encontrar y gestionar las etiquetas de un contacto es mucho más sencillo dado la tabla intermedia contact_tags...
+ gestionar cuantos contactos tiene una misma etiqueta también resulta más sencillo de encontrar
− Implica sincronizar y mantener una tabla adicional
− Hay que definir qué ocurre con las asociaciones cuando se elimina un contacto o etiqueta

## Decisión
Opción b, dado que buscamos la agilidad a la hora de sacar datos.

## Consecuencias
+ Facilidad de lectura y agregación
+ Evitamos referencias inválidas y duplicaciones
− Si se elimina una etiqueta, recae sobre ambas tablas. 
+ Renombrar o cambiar el color de una etiqueta solo requiere actualizar una fila de tags
- Las consultas requieren unir tablas mediante JOIN
- `tags.name` tiene una restricción `UNIQUE` que distingue mayúsculas y minúsculas. El código convierte los nombres a minúsculas antes de guardarlos. Si se omite esta normalización, podrían coexistir etiquetas como `VIP` y `vip`.