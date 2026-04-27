import Image from "next/image";
import Link from "next/link";

interface NinjaCharacter {
  id: number;
  name: string;
  images: string[];
  jutsu?: string[];
  personal?: {
    affiliation?: string | string[];
    status?: string;
    clan?: string;
  };
  rank?: {
    ninjaRank?: Record<string, string>;
  };
}

interface ApiResponse {
  characters: NinjaCharacter[];
}

async function getNinjas(): Promise<NinjaCharacter[]> {
  await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate network delay

  try {
    const res = await fetch(
      "https://dattebayo-api.onrender.com/characters?page=1&limit=12",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data: ApiResponse = await res.json();
    return data.characters ?? [];
  } catch {
    return [];
  }
}

function getFirstRank(rank?: NinjaCharacter["rank"]): string {
  if (!rank?.ninjaRank) return "Unknown";
  return Object.values(rank.ninjaRank)[0] ?? "Unknown";
}

function getAffiliation(personal?: NinjaCharacter["personal"]): string {
  if (!personal?.affiliation) return "Unknown";
  if (Array.isArray(personal.affiliation)) return personal.affiliation[0] ?? "Unknown";
  return personal.affiliation;
}

const rankColor: Record<string, string> = {
  Kage: "bg-violet-500/15 text-violet-300 border-violet-300/40",
  Jonin: "bg-cyan-300/15 text-cyan-300 border-cyan-300/40",
  Chunin: "bg-amber-400/15 text-amber-300 border-amber-300/40",
  Genin: "bg-emerald-400/15 text-emerald-300 border-emerald-300/40",
};

export default async function Ninjalist() {
  const ninjas = await getNinjas();

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
            Roster — {ninjas.length} Ninjas
          </p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-[0.08em] text-white sm:text-5xl">
            Ninja List
          </h1>
        </div>

        {ninjas.length === 0 ? (
          <p className="text-slate-400">Could not load ninjas. The API may be sleeping — try refreshing.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ninjas.map((ninja) => {
              const rank = getFirstRank(ninja.rank);
              const affiliation = getAffiliation(ninja.personal);
              const isDeceased = ninja.personal?.status === "Deceased";
              const jutsu = ninja.jutsu?.slice(0, 2) ?? [];
              const image = ninja.images?.[0];

              return (
                <div
                  key={ninja.id}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-cyan-300/40 hover:bg-white/8"
                >
                  <div className="flex items-start justify-between gap-3">
                    {image ? (
                      <Image
                        src={image}
                        alt={ninja.name}
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-300 text-lg font-black text-slate-950">
                        {ninja.name.charAt(0)}
                      </div>
                    )}
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                        rankColor[rank] ?? "bg-white/10 text-white border-white/20"
                      }`}
                    >
                      {rank}
                    </span>
                  </div>

                  <div>
                    <Link href={`/ninjas/${ninja.id}`} className="block">
                    <h2 className="text-lg font-black uppercase tracking-[0.1em] text-white">
                      {ninja.name}
                    </h2>
                    </Link>
                    {jutsu.length > 0 && (
                      <p className="mt-1 text-sm text-slate-400">{jutsu.join(" · ")}</p>
                    )}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500">
                    <span className="truncate">{affiliation}</span>
                    <span
                      className={`ml-2 shrink-0 font-semibold ${
                        isDeceased ? "text-red-400" : "text-emerald-400"
                      }`}
                    >
                      ● {isDeceased ? "Deceased" : "Active"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
