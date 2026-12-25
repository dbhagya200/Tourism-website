import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MapPin, Phone, Globe } from "lucide-react";

interface LegalSection {
    number: number;
    title: string;
    content: ReactNode;
}

interface LegalLayoutProps {
    title: string;
    titleAccent: string;
    subtitle: string;
    lastUpdated: string;
    intro: ReactNode;
    sections: LegalSection[];
    showContact?: boolean;
}

export function LegalLayout({
    title,
    titleAccent,
    subtitle,
    lastUpdated,
    intro,
    sections,
    showContact = false,
}: LegalLayoutProps) {
    return (
        <div className="relative min-h-screen bg-slate-950 text-white pt-28 pb-20 px-6 md:px-8 overflow-hidden">
            {/* Background decorative gradients */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-3xl" />
                <div className="absolute top-1/3 -left-40 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-sky-400/5 blur-3xl" />
            </div>

            <div className="relative max-w-4xl mx-auto">

                {/* Hero header */}
                <div className="mb-14">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-300 text-xs font-bold uppercase tracking-widest mb-5">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                        Legal Document
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight mb-4">
                        {title}{" "}
                        <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                            {titleAccent}
                        </span>
                    </h1>

                    <p className="text-sky-100/60 text-base md:text-lg max-w-2xl leading-relaxed">
                        {subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-sky-200/50">
                        <span className="flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-sky-400" />
                            Ceylon Visit Tours Sri Lanka
                        </span>
                        <span className="w-px h-4 bg-white/10" />
                        <span>Last Updated: {lastUpdated}</span>
                    </div>
                </div>

                {/* Intro card */}
                <div className="relative rounded-2xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 backdrop-blur-xl p-6 md:p-8 mb-10 shadow-2xl shadow-black/20">
                    <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" />
                    <div className="text-sky-100/80 leading-relaxed">{intro}</div>
                </div>

                {/* Sections */}
                <div className="space-y-6">
                    {sections.map((section) => (
                        <section
                            key={section.number}
                            className="group relative rounded-2xl bg-white/[0.03] border border-white/10 hover:border-sky-400/30 hover:bg-white/[0.05] transition-all duration-300 p-6 md:p-8 shadow-lg shadow-black/10"
                        >
                            {/* Hover glow */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-500/0 via-sky-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="relative flex items-start gap-4 md:gap-5">
                                {/* Number badge */}
                                <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center font-black text-white text-sm md:text-base shadow-lg shadow-sky-500/30 group-hover:scale-105 transition-transform duration-300">
                                    {String(section.number).padStart(2, "0")}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <h2 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-sky-300 transition-colors">
                                        {section.title}
                                    </h2>
                                    <div className="text-sky-100/75 leading-relaxed text-sm md:text-base space-y-3 [&_ul]:list-none [&_ul]:space-y-2 [&_li]:relative [&_li]:pl-5 [&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-2 [&_li]:before:w-1.5 [&_li]:before:h-1.5 [&_li]:before:rounded-full [&_li]:before:bg-sky-400/60">
                                        {section.content}
                                    </div>
                                </div>
                            </div>
                        </section>
                    ))}
                </div>

                {/* Contact card */}
                {showContact && (
                    <div className="mt-12 relative rounded-2xl bg-gradient-to-br from-sky-500/10 to-blue-600/5 border border-sky-400/20 p-6 md:p-8 overflow-hidden">
                        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl" />
                        <div className="relative">
                            <h3 className="text-xl font-bold text-white mb-1">Need to reach us?</h3>
                            <p className="text-sky-100/60 text-sm mb-6">
                                Our team is happy to help with any questions about this policy.
                            </p>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <a
                                    href="tel:+94761400628"
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400/40 hover:bg-white/10 transition-all group"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                                        <Phone size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-sky-300/60 font-bold">Phone / WhatsApp</p>
                                        <p className="text-sm font-semibold text-white">+94 76 140 0628</p>
                                    </div>
                                </a>

                                <a
                                    href="mailto:ceylonvisittours@gmail.com"
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400/40 hover:bg-white/10 transition-all group"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                                        <Mail size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-sky-300/60 font-bold">Email</p>
                                        <p className="text-sm font-semibold text-white break-all">ceylonvisittours@gmail.com</p>
                                    </div>
                                </a>

                                <a
                                    href="https://www.ceylonvisittours.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-sky-400/40 hover:bg-white/10 transition-all group"
                                >
                                    <div className="w-9 h-9 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                                        <Globe size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-sky-300/60 font-bold">Website</p>
                                        <p className="text-sm font-semibold text-white">ceylonvisittours.com</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10">
                                    <div className="w-9 h-9 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-300">
                                        <MapPin size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[11px] uppercase tracking-wider text-sky-300/60 font-bold">Location</p>
                                        <p className="text-sm font-semibold text-white">Sri Lanka</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer note */}
                <p className="text-center text-xs text-sky-200/30 mt-10">
                    © 2026 Ceylon Visit Tours Sri Lanka. All rights reserved.
                </p>
            </div>
        </div>
    );
}