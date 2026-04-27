import Link from "next/link";

export default function NotFound() {
    return (
        <main className="relative min-h-[70vh] overflow-hidden bg-slate-950 px-6 py-14 text-white sm:py-20">
            <div className="absolute left-1/3 top-10 h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute bottom-8 right-1/4 h-44 w-44 rounded-full bg-violet-400/20 blur-3xl" />

            <section className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_90px_rgba(2,132,199,0.2)] backdrop-blur sm:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300">Error 404</p>

                <h1 className="mt-4 text-4xl font-black uppercase tracking-[0.08em] text-white sm:text-6xl">
                    Page Not Found
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                    The page you are trying to access does not exist or has moved. Use one of the options below to return to an active route.
                </p>

                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-950 transition hover:bg-white"
                    >
                        Go Home
                    </Link>
                    <Link
                        href="/ninjas"
                        className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300"
                    >
                        View Ninja List
                    </Link>
                </div>

                <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-xs uppercase tracking-[0.16em] text-slate-400">
                    If this keeps happening, check the URL for typos or return through the main navigation.
                </div>
            </section>
        </main>
    );
}