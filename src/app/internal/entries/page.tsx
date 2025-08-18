import { prisma } from "@/lib/prisma";
import Delete from "./delete";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export default async function page() {
  const entries = await prisma.entries.findMany();

  return (
    <div>
      <h1 className="font-medium text-lg mb-2">Total de {entries.length} entries</h1>
      <Link href="/internal/newEntry" className="bg-neutral-800 border border-neutral-700 px-3 py-2 rounded-md">Adicionar novo</Link>
      <div className="flex flex-col gap-3">
        {entries.map(({ name, id, description, respostas }) => (
          <div key={id} className="border p-4">
            <h2 className="font-semibold">{name}</h2>
            <p>{description}</p>
            <p className="text-xs mb-2">{respostas}</p>
            <Delete id={id} />
          </div>
        ))}
      </div>
    </div>
  );
}
