import Link from "next/link";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.2),_transparent_35%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-6 py-14 sm:py-20">
      <div className="absolute left-1/3 top-12 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-12 right-1/4 h-52 w-52 rounded-full bg-violet-500/15 blur-3xl" />

      <section className="relative mx-auto max-w-6xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_90px_rgba(2,132,199,0.15)] backdrop-blur sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Ninja List Platform</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-black uppercase tracking-[0.08em] text-white sm:text-6xl">
          Plan Missions. Track Ninjas. Stay Focused.
        </h1>
        <p className="mt-6 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
          A focused dashboard for your ninja roster. Browse profiles, inspect details, and keep every mission organized in one clean interface.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/ninjas"
            className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-white"
          >
            Open Ninja List
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
          >
            About Platform
          </Link>
        </div>
      </section>

      <section className="relative mx-auto mt-8 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Roster View</p>
          <h2 className="mt-3 text-2xl font-black uppercase tracking-[0.08em] text-white">Fast Search</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">Move through ninja cards quickly and open detailed profiles with one click.</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Details View</p>
          <h2 className="mt-3 text-2xl font-black uppercase tracking-[0.08em] text-white">Clear Data</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">Ranks, affiliations, nature types, and jutsu are presented in a clean layout.</p>
        </article>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:col-span-2 lg:col-span-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Design System</p>
          <h2 className="mt-3 text-2xl font-black uppercase tracking-[0.08em] text-white">Consistent UI</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">Unified dark theme across home, detail pages, and loading states without white flashes.</p>
        </article>
      </section>
    </main>
  );
}
