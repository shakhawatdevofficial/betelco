import { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { FileText, Zap, ChevronLeft, ChevronRight, Search } from 'lucide-react';

export default function ProjectSection({ projects = [] }) {
    const { brochureUrl } = usePage().props;
    const scrollRef = useRef(null);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (!projects.length || paused) return;
        const timer = setInterval(() => {
            const el = scrollRef.current;
            if (!el) return;
            const cardWidth = el.firstElementChild?.offsetWidth || el.offsetWidth;
            if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 5) {
                el.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                el.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        }, 3000);
        return () => clearInterval(timer);
    }, [projects.length, paused]);

    if (!projects.length) return null;

    const scroll = (dir) => {
        if (!scrollRef.current) return;
        const amount = scrollRef.current.firstElementChild?.offsetWidth || scrollRef.current.offsetWidth;
        scrollRef.current.scrollBy({
            left: dir === 'left' ? -amount : amount,
            behavior: 'smooth',
        });
    };

    return (
        <section className="pt-16 bg-white">
            {/* Centered Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide uppercase text-slate-600 mb-3">
                    OUR PROJECTS
                </h2>
                <div className="flex items-center justify-center gap-3 mb-5">
                    <span className="h-px w-12 bg-slate-300" />
                    <span className="w-6 h-6 rounded bg-[#F26522] text-white flex items-center justify-center">
                        <Zap className="w-3.5 h-3.5" />
                    </span>
                    <span className="h-px w-12 bg-slate-300" />
                </div>

                {brochureUrl ? (
                    <a
                        href={brochureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B2847] hover:text-[#F26522] transition-colors"
                    >
                        <FileText className="w-5 h-5 text-red-600" />
                        <span>Download Brochure</span>
                    </a>
                ) : (
                    <Link
                        href="/resources"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B2847] hover:text-[#F26522] transition-colors"
                    >
                        <FileText className="w-5 h-5 text-red-600" />
                        <span>Download Brochure</span>
                    </Link>
                )}
            </div>

            {/* Full-Width Edge-to-Edge 5-Column Strip */}
            <div
                className="relative"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <button
                    type="button"
                    onClick={() => scroll('left')}
                    aria-label="Previous Projects"
                    className="absolute left-0 top-24 z-20 w-8 h-10 bg-black/50 hover:bg-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                <div
                    ref={scrollRef}
                    className="grid grid-flow-col auto-cols-[100%] sm:auto-cols-[50%] md:auto-cols-[33.333%] lg:auto-cols-[20%] overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                >
                    {projects.map((project) => (
                        <Link
                            key={project.id}
                            href={`/projects/${project.slug}`}
                            className="group block"
                        >
                            {/* Top Image */}
                            <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-200">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <Search className="w-7 h-7 text-white" />
                                </div>
                            </div>

                            {/* Bottom Gold Strip */}
                            <div className="bg-[#E5B332] text-slate-900 px-5 py-6 min-h-[140px]">
                                <h3 className="text-sm font-extrabold leading-snug mb-2">
                                    Project: {project.title}
                                </h3>
                                {project.capacity && (
                                    <p className="text-xs font-medium text-slate-900">
                                        {project.capacity}
                                    </p>
                                )}
                                <p className="text-xs font-medium text-slate-900">
                                    Location: {project.location}
                                </p>
                                {project.client && (
                                    <p className="text-xs font-medium text-slate-900">
                                        Client: {project.client}
                                    </p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>

                <button
                    type="button"
                    onClick={() => scroll('right')}
                    aria-label="Next Projects"
                    className="absolute right-0 top-24 z-20 w-8 h-10 bg-black/50 hover:bg-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>
        </section>
    );
}
