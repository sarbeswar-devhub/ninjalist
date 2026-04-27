export default function Contact() {

    return(
        <main className="relative overflow-hidden bg-[radial-gradient(circle_at_bottom_left,_rgba(34,211,238,0.16),_transparent_32%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-6 py-14 sm:py-20">
            <div className="absolute right-1/4 top-20 h-44 w-44 rounded-full bg-violet-500/15 blur-3xl" />

            <section className="relative mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur sm:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Contact Ninja List</p>
                <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.08em] text-white sm:text-5xl">Let&apos;s Connect</h1>
                <p className="mt-6 max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">
                    Need support, feedback, or feature requests? Reach out through any channel below and we will respond as quickly as possible.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Email</p>
                        <p className="mt-3 text-sm text-slate-200">support@ninjalist.dev</p>
                    </article>
                    <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Community</p>
                        <p className="mt-3 text-sm text-slate-200">discord.gg/ninjalist</p>
                    </article>
                    <article className="rounded-2xl border border-white/10 bg-slate-900/50 p-5 sm:col-span-2 lg:col-span-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Response Time</p>
                        <p className="mt-3 text-sm text-slate-200">Within 24 hours</p>
                    </article>
                </div>
            </section>
        </main>
    )
}