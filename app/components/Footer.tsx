import Link from "next/link"

export default function Footer() {

    const year = new Date().getFullYear()

    return(
        <footer className="border-t border-white/10 bg-slate-950 text-slate-200">
            <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
                <div className="space-y-3">
                    <Link
                        href="/"
                        className="inline-block text-2xl font-black uppercase tracking-[0.2em] text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                        Ninja List
                    </Link>
                    <p className="max-w-md text-sm leading-6 text-slate-400">
                        Clean lists, sharp focus, and a simple place to keep your ninja work organized.
                    </p>
                </div>

                <div className="space-y-3">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Navigate</h2>
                    <div className="flex flex-col gap-2 text-sm text-slate-400">
                        <Link href="/" className="transition hover:text-cyan-300">Home</Link>
                        <Link href="/about" className="transition hover:text-cyan-300">About</Link>
                        <Link href="/contact" className="transition hover:text-cyan-300">Contact</Link>
                    </div>
                </div>

                <div className="space-y-3">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">Built For</h2>
                    <p className="text-sm leading-6 text-slate-400">
                        Fast browsing, clear navigation, and a layout that stays consistent across pages.
                    </p>
                </div>
            </div>

            <div className="border-t border-white/10 px-6 py-4">
                <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs uppercase tracking-[0.16em] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>Copyright {year} Ninja List</p>
                    <p>Built with Next.js and Tailwind CSS</p>
                </div>
            </div>
        </footer>
    )
}