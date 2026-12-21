# ADR-001: Base de datos y ORM

Estado: Aceptado · 07/12/2026 · Actualizado 21/12/2026

## Contexto
El mini-CRM se despliega en Vercel (funciones serverless) y necesita una base de datos
accesible desde cualquier equipo. Es un proyecto de aprendizaje; en el trabajo se usa
PostgreSQL. El objetivo del proyecto es entender lo que se construye, incluido el SQL.

## Opciones consideradas
### Base de datos
1. PostgreSQL alojado (Neon)
2. SQLite

### ORM
1. Drizzle
2. Prisma

## Decisión
- PostgreSQL alojado en Neon: funciona con Vercel sin trucos (un fichero SQLite no
  persiste en funciones serverless) y lo aprendido se transfiere al trabajo.
- Drizzle: está muy cerca de SQL y obliga a entenderlo, que es el objetivo del proyecto.
- Cambios de estructura mediante migraciones con ficheros (generate + migrate),
  no sincronización directa, para tener historial, revisión y reproducibilidad.

## Consecuencias
+ Funciona con Vercel; accesible desde cualquier equipo.
+ Lo aprendido de PostgreSQL y SQL se transfiere al trabajo y a cualquier ORM.
+ El historial de la estructura queda versionado en Git (carpeta drizzle/).
− Dependencia de un servicio externo y de conexión a internet; límites del plan gratuito.
− Drizzle tiene menos tutoriales y ejemplos que Prisma.
− Drizzle está en versión release candidate (1.0.0-rc.6): puede haber cambios antes de
  la versión estable.