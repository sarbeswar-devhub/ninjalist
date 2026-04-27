export default function About() {

    return(
        <main className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.18),_transparent_30%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-6 py-14 sm:py-20">
            <div className="absolute left-1/4 top-16 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />

            <section className="relative mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur sm:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">About Ninja List</p>
                <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.08em] text-white sm:text-5xl">Built For Focused Work</h1>
                <p className="mt-6 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
                    Ninja List is designed as a clean mission board for character tracking and profile discovery. The interface prioritizes readability, speed, and consistency so you can move from list view to detailed insights without friction.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                        <h2 className="text-lg font-black uppercase tracking-[0.08em] text-white">Our Goal</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-400">Deliver a professional ninja database layout that feels sharp on desktop and mobile.</p>
                    </article>
                    <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                        <h2 className="text-lg font-black uppercase tracking-[0.08em] text-white">Core Principle</h2>
                        <p className="mt-3 text-sm leading-7 text-slate-400">Keep information dense but visually calm, so users focus on data instead of UI noise.</p>
                    </article>
                </div>
            </section>
        </main>
    )
}