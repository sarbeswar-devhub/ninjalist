"use client"

import Link from "next/link"
import { useState } from "react"

const navItems = [
    { href: "/", label: "Home" },
    { href: "/ninjas", label: "Ninjas" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
]

const desktopLinkClassName = "rounded-full border border-white/10 px-4 py-2 text-slate-100 transition hover:border-cyan-300 hover:bg-cyan-300 hover:text-slate-950"
const mobileLinkClassName = "rounded-2xl border border-white/10 px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-slate-100 transition hover:border-cyan-300 hover:bg-cyan-300 hover:text-slate-950"

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false)

    return(
        <nav className="border-b border-black/10 bg-slate-950 text-white shadow-sm">
            <div className="mx-auto max-w-6xl px-6 py-4">
                <div className="flex items-center justify-between gap-4">
                    <Link
                        href="/"
                        className="text-2xl font-black uppercase tracking-[0.2em] text-cyan-300 transition-colors hover:text-cyan-200"
                        onClick={() => setIsOpen(false)}
                    >
                        Ninja List
                    </Link>

                    <button
                        type="button"
                        className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:border-cyan-300 hover:text-cyan-300 md:hidden"
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav"
                        aria-label="Toggle navigation menu"
                        onClick={() => setIsOpen((open) => !open)}
                    >
                        {isOpen ? "Close" : "Menu"}
                    </button>

                    <div className="hidden items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] md:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={desktopLinkClassName}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div
                    id="mobile-nav"
                    className={`${isOpen ? "mt-4 flex" : "hidden"} flex-col gap-2 border-t border-white/10 pt-4 md:hidden`}
                >
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={mobileLinkClassName}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}


