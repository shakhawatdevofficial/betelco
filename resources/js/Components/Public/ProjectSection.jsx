import { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';

export default function ProjectSection({ projects = [] }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [cardWidth, setCardWidth] = useState(0);
    const cardRef = useRef(null);

    const items = projects.length ? [...projects, ...projects] : [];

    useEffect(() => {
        const updateWidth = () => {
            if (cardRef.current) {
                setCardWidth(cardRef.current.offsetWidth);
            }
        };
        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    useEffect(() => {
        if (paused || projects.length <= 1) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % projects.length);
        }, 3500);
        return () => clearInterval(timer);
    }, [paused, projects.length]);

    if (!projects.length) return null;

    const prevSlide = () => setIndex((prev) => (prev - 1 + projects.length) % projects.length);
    const nextSlide = () => setIndex((prev) => (prev + 1) % projects.length);

    return (
        <section
            className="py-16 bg-white overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                            <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847]">
                                OUR PROJECTS
                            </h2>
                        </div>
                        <p className="text-slate-600 text-sm sm:text-base">
                            Trusted by leading organizations across various sectors.
                        </p>
                    </div>

                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 border border-[#F26522] text-[#F26522] hover:bg-[#F26522] hover:text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                        <span>View All Projects</span>
                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                            <path
                                fillRule="evenodd"
                                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </Link>
                </div>

                {/* Slider */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous Projects"
                        className="flex absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 text-[#F26522] hover:bg-[#F26522] hover:text-white items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${index * cardWidth}px)` }}
                        >
                            {items.map((project, idx) => (
                                <div
                                    key={`${project.id}-${idx}`}
                                    ref={idx === 0 ? cardRef : null}
                                    className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2.5"
                                >
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="group block rounded-xl overflow-hidden border border-slate-100 bg-slate-50 shadow-sm hover:shadow-md transition-all duration-300"
                                    >
                                        <div className="h-44 overflow-hidden">
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-4">
                                            <h3 className="text-sm font-bold text-[#0B2847] group-hover:text-[#F26522] transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-xs text-slate-500 mt-0.5">{project.location}</p>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Projects"
                        className="flex absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 text-[#F26522] hover:bg-[#F26522] hover:text-white items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
