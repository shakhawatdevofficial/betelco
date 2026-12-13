import { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';

export default function HeroSlider({ slides = [] }) {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || slides.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [paused, slides.length]);

    if (!slides.length) return null;

    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

    return (
        <section
            className="relative w-full h-[380px] sm:h-[420px] lg:h-[460px] overflow-hidden bg-[#0B2847]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* Background Slides */}
            {slides.map((slide, index) => {
                const isActive = index === current;
                return (
                    <div
                        key={slide.id ?? index}
                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                            isActive
                                ? 'opacity-100 translate-x-0 z-10'
                                : 'opacity-0 translate-x-12 z-0 pointer-events-none'
                        }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover object-center"
                        />
                        {/* Subtle dark gradient on mobile so text is always readable */}
                        <div className="absolute inset-0 bg-[#0B2847]/70 lg:bg-transparent" />
                    </div>
                );
            })}

            {/* Left Angled Navy Overlay + Orange Accent Stripe (HTML/CSS) */}
            <div className="hidden lg:block absolute inset-y-0 left-0 w-[56%] z-20 pointer-events-none">
                {/* Orange diagonal accent strip behind the navy polygon */}
                <div
                    className="absolute inset-0 bg-gradient-to-tr from-[#0B2847] via-[#F26522]/80 to-[#F26522]"
                    style={{ clipPath: 'polygon(0 0, 96% 0, 82% 100%, 0 100%)' }}
                />
                {/* Main Navy Blue angled panel */}
                <div
                    className="absolute inset-0 bg-gradient-to-br from-[#071D36] via-[#0B2847] to-[#0E3156]"
                    style={{ clipPath: 'polygon(0 0, 91% 0, 79% 100%, 0 100%)' }}
                />
            </div>

            {/* Slide Content */}
            <div className="relative z-30 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 flex items-center">
                <div className="relative w-full max-w-xl h-full text-white">
                    {slides.map((slide, index) => {
                        const isActive = index === current;
                        return (
                            <div
                                key={slide.id ?? index}
                                className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ease-in-out ${
                                    isActive
                                        ? 'opacity-100 translate-x-0'
                                        : 'opacity-0 -translate-x-12 pointer-events-none'
                                }`}
                            >
                                <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-slate-200 mb-2">
                                    {slide.eyebrow}
                                </p>

                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-3">
                                    {slide.title}{' '}
                                    <span className="text-[#F26522] block sm:inline">
                                        {slide.highlight}
                                    </span>{' '}
                                    <span className="block">{slide.subtitle}</span>
                                </h1>

                                <p className="text-sm text-slate-200 leading-relaxed mb-5 max-w-lg">
                                    {slide.description}
                                </p>

                                <div className="flex flex-wrap items-center gap-4">
                                    <Link
                                        href={slide.primary_cta_url || '/products'}
                                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-6 py-3 rounded-lg shadow-md transition-colors"
                                    >
                                        <span>{slide.primary_cta_text || 'Our Products'}</span>
                                        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                            <path
                                                fillRule="evenodd"
                                                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </Link>

                                    <Link
                                        href={slide.secondary_cta_url || '/quote'}
                                        className="inline-flex items-center gap-2 border border-white/60 hover:border-white hover:bg-white/10 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                            />
                                        </svg>
                                        <span>{slide.secondary_cta_text || 'Get a Quote'}</span>
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Left Arrow */}
            {slides.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous Slide"
                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/60 bg-black/25 hover:bg-[#F26522] hover:border-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Right Arrow */}
                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Slide"
                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full border border-white/60 bg-black/25 hover:bg-[#F26522] hover:border-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>

                    {/* Pagination Dots */}
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setCurrent(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                                    index === current
                                        ? 'w-7 bg-[#F26522]'
                                        : 'w-2.5 bg-white/70 hover:bg-white'
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}
