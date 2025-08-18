import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store"; 

export default async function page() {
  const entries = await prisma.entries.findMany();

  return (
    <div>
      <h1 className="font-medium text-lg">Total de {entries.length} entries</h1>
      <div className="flex flex-col gap-3">
        {entries.map(({ name, id, description, respostas }) => (
          <div key={id} className="border p-4">
            <h2 className="font-semibold">{name}</h2>
            <p>{description}</p>
            <p className="text-xs">{respostas}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
