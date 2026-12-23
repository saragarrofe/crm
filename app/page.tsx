import { db } from '@/db';
import { sql } from 'drizzle-orm';
import { Suspense } from 'react';

async function DatabaseTime() {
  const result = await db.execute(sql`select now() as now`);
  const now = result.rows[0]?.now;

  return <p>Hora de la base de datos: {String(now)}</p>;
}

export default function Page() {
  return (
    <main>
      <Suspense fallback={<p>Consultando hora...</p>}>
        <DatabaseTime />
      </Suspense>
    </main>
  );
}