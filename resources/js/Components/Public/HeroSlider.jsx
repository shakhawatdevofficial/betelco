import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, Phone } from 'lucide-react';

export default function HeroSlider({ slides = [] }) {
    const { props } = usePage();
    const socials = props?.socialLinks || [];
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
            className="relative w-full h-[500px] sm:h-[560px] lg:h-[600px] overflow-hidden bg-[#0B2847]"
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
                        <div className="absolute inset-0 bg-black/25" />
                    </div>
                );
            })}

            {/* Right Half Full-Height Dark Overlay */}
            <div className="hidden lg:block absolute inset-y-0 right-0 w-1/2 bg-black/65 z-10 pointer-events-none" />

            {/* Center Vertical "WELCOME TO BETELCO" Box */}
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-40 h-60 border-2 border-white/80 bg-white/15 backdrop-blur-[1px] items-center justify-center pointer-events-none">
                <span className="-rotate-90 whitespace-nowrap text-[11px] font-semibold tracking-[0.35em] uppercase text-slate-900/90">
                    WELCOME TO BETELCO
                </span>
            </div>

            {/* Floating Phone Pill Flush Right */}
            <a
                href="tel:+8801742443344"
                className="hidden sm:inline-flex items-center gap-2 absolute top-24 right-0 z-30 bg-[#F26522]/85 hover:bg-[#F26522] text-white text-xs font-semibold px-5 py-2 shadow-md transition-colors"
            >
                <Phone className="w-3.5 h-3.5" />
                <span>+88 01742443344</span>
            </a>

            {/* Right Half Content */}
            <div className="relative z-20 h-full max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-end">
                <div className="w-full lg:w-1/2 lg:pl-12 bg-black/60 lg:bg-transparent p-6 lg:p-0 rounded-lg text-white">
                    {slides.map((slide, index) => {
                        const isActive = index === current;
                        return (
                            <div
                                key={slide.id ?? index}
                                className={`transition-all duration-700 ${
                                    isActive ? 'block opacity-100' : 'hidden opacity-0'
                                }`}
                            >
                                <p className="text-xl sm:text-2xl lg:text-3xl font-light text-white mb-1">
                                    {slide.eyebrow || 'Electrical Power'}
                                </p>
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-wide mb-4">
                                    {slide.title}{' '}
                                    {slide.highlight && (
                                        <span className="text-white">{slide.highlight}</span>
                                    )}
                                </h1>
                                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6 max-w-lg">
                                    {slide.description}
                                </p>
                                <div className="flex items-center gap-2">
                                    {socials.map((s) => (
                                        <a
                                            key={s.id ?? s.icon}
                                            href={s.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            title={s.name}
                                            className="w-8 h-8 bg-[#F26522]/45 hover:bg-[#F26522] text-white text-sm flex items-center justify-center cursor-pointer transition-colors"
                                        >
                                            <i className={s.icon} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Attitude Typography */}
            <div className="absolute bottom-2 inset-x-0 z-30 px-4 sm:px-8 pointer-events-none">
                <p className="text-xl sm:text-3xl lg:text-4xl tracking-wide text-white/90 font-light truncate text-center lg:text-left">
                    we believe in the <span className="font-extrabold text-white">CAN DO</span>{' '}
                    <span className="text-white/40 font-light">ATTITUDE</span>
                </p>
            </div>

            {/* Arrows */}
            {slides.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous Slide"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/40 hover:bg-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Slide"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/40 hover:bg-[#F26522] text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </>
            )}
        </section>
    );
}
