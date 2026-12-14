// Prueba de vida: una página (Server Component) que consulte la hora de la base de datos (select now()) y la muestre
// test para comprobar la hora de la base de datos con un componente de servidor (Server Component)

const PageTest = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/db`, {
    cache: "no-store",
  });
  const data = await res.json();

  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <main className="flex w-full flex-1 flex-col items-center justify-center gap-6 px-20 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-[5rem]">
          Hora de la base de datos:{" "}
          <span className="text-[hsl(280,100%,70%)]">{data.now}</span>
        </h1>
      </main>
    </div>
  );
}