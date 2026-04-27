import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface NinjaCharacter {
    id: number;
    name: string;
    images?: string[];
    jutsu?: string[];
    natureType?: string[];
    personal?: {
        status?: string;
        sex?: string;
        clan?: string;
        birthdate?: string;
        affiliation?: string | string[];
    };
    rank?: {
        ninjaRank?: Record<string, string>;
    };
}

async function getNinjaById(id: string): Promise<NinjaCharacter | null> {
    await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate network delay
    
    try {
        const res = await fetch(`https://dattebayo-api.onrender.com/characters/${id}`, {
            next: { revalidate: 3600 },
        });

        console.log("Fetch status:", res);

        if (!res.ok) {
            return null;
        }

        return res.json();
    } catch {
        return null;
    }
}

function getRank(rank?: NinjaCharacter["rank"]): string {
    if (!rank?.ninjaRank) return "Unknown";
    return Object.values(rank.ninjaRank)[0] ?? "Unknown";
}

function getAffiliation(personal?: NinjaCharacter["personal"]): string {
    if (!personal?.affiliation) return "Unknown";
    if (Array.isArray(personal.affiliation)) {
        return personal.affiliation[0] ?? "Unknown";
    }
    return personal.affiliation;
}

const rankColor: Record<string, string> = {
    Kage: "bg-violet-500/15 text-violet-300 border-violet-300/40",
    Jonin: "bg-cyan-300/15 text-cyan-300 border-cyan-300/40",
    Chunin: "bg-amber-400/15 text-amber-300 border-amber-300/40",
    Genin: "bg-emerald-400/15 text-emerald-300 border-emerald-300/40",
};

export default async function NinjaDetails({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    console.log("Received ID:", id);

    const ninja = await getNinjaById(id);

    if (!ninja) {
        notFound();
    }

    const rank = getRank(ninja.rank);
    const affiliation = getAffiliation(ninja.personal);
    const isDeceased = ninja.personal?.status === "Deceased";
    const jutsu = ninja.jutsu?.slice(0, 10) ?? [];
    const nature = ninja.natureType?.slice(0, 6) ?? [];
    const image = ninja.images?.[0];

    return (
        <main className="min-h-screen bg-slate-950 px-6 py-10">
            <div className="mx-auto max-w-5xl">
                <Link
                    href="/ninjas"
                    className="mb-6 inline-flex rounded-full border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300"
                >
                    Back To Ninja List
                </Link>

                <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                    <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
                        <div className="border-b border-white/10 bg-slate-900/60 p-6 lg:border-b-0 lg:border-r">
                            {image ? (
                                <Image
                                    src={image}
                                    alt={ninja.name}
                                    width={500}
                                    height={500}
                                    className="h-[22rem] w-full rounded-2xl object-cover"
                                    unoptimized
                                />
                            ) : (
                                <div className="flex h-[22rem] w-full items-center justify-center rounded-2xl bg-cyan-300 text-7xl font-black text-slate-950">
                                    {ninja.name.charAt(0)}
                                </div>
                            )}

                            <div className="mt-5 grid gap-3 text-sm text-slate-300">
                                <p>
                                    <span className="text-slate-500">ID:</span> {ninja.id}
                                </p>
                                <p>
                                    <span className="text-slate-500">Clan:</span> {ninja.personal?.clan ?? "Unknown"}
                                </p>
                                <p>
                                    <span className="text-slate-500">Birthdate:</span> {ninja.personal?.birthdate ?? "Unknown"}
                                </p>
                            </div>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="mb-5 flex flex-wrap gap-2">
                                <span
                                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                                        rankColor[rank] ?? "bg-white/10 text-white border-white/20"
                                    }`}
                                >
                                    {rank}
                                </span>
                                <span
                                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                                        isDeceased
                                            ? "border-red-400/40 bg-red-500/15 text-red-300"
                                            : "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                                    }`}
                                >
                                    {isDeceased ? "Deceased" : "Active"}
                                </span>
                            </div>

                            <h1 className="text-3xl font-black uppercase tracking-[0.08em] text-white sm:text-4xl">
                                {ninja.name}
                            </h1>

                            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Affiliation</p>
                                    <p className="mt-2 text-sm text-slate-200">{affiliation}</p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Sex</p>
                                    <p className="mt-2 text-sm text-slate-200">{ninja.personal?.sex ?? "Unknown"}</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Nature Types</h2>
                                {nature.length > 0 ? (
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {nature.map((item) => (
                                            <span
                                                key={item}
                                                className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="mt-3 text-sm text-slate-400">No nature types listed.</p>
                                )}
                            </div>

                            <div className="mt-8">
                                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Top Jutsu</h2>
                                {jutsu.length > 0 ? (
                                    <ul className="mt-3 space-y-2">
                                        {jutsu.map((item) => (
                                            <li
                                                key={item}
                                                className="rounded-xl border border-white/10 bg-slate-900/50 px-3 py-2 text-sm text-slate-300"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="mt-3 text-sm text-slate-400">No jutsu listed.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}