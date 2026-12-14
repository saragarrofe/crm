import { db } from '@/db';
import { sql } from 'drizzle-orm';

export default async function Page() {
  const result = await db.execute(sql`select now() as now`);
  const now = result.rows[0]?.now;

  return <main>Hora de la base de datos: {String(now)}</main>;
}