import { useEffect, useState } from 'react';
import { Handshake } from 'lucide-react';

const defaultClients = [
    { name: 'SIEMENS', color: 'text-teal-700' },
    { name: 'DPDC', color: 'text-[#0B2847]' },
    { name: 'BPDB', color: 'text-blue-700' },
    { name: 'PGCB', color: 'text-emerald-700' },
    { name: 'DESCO', color: 'text-sky-700' },
    { name: 'REB', color: 'text-red-700' },
    { name: 'T.K. GROUP', color: 'text-indigo-800' },
    { name: 'CONCORD', color: 'text-[#0B2847]' },
    { name: 'RAHIMAFROOZ', color: 'text-blue-800' },
    { name: 'BRAC', color: 'text-pink-600' },
    { name: 'GRAMEENPHONE', color: 'text-sky-500' },
    { name: 'TRANSCOM', color: 'text-slate-700' },
    { name: 'MEGHNA GROUP', color: 'text-slate-800' },
    { name: 'BATA', color: 'text-red-600' },
    { name: 'CHEVRON', color: 'text-blue-700' },
    { name: 'SQUARE', color: 'text-green-600' },
    { name: 'ANWAR GROUP', color: 'text-red-700' },
    { name: 'LABAID PHARMA', color: 'text-indigo-700' },
];

export default function ClienteleSection({ clients = defaultClients, showHeader = true }) {
    const pageSize = 12;
    const slides = [];
    for (let i = 0; i < clients.length; i += pageSize) {
        slides.push(clients.slice(i, i + pageSize));
    }
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 2000);
        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                {showHeader && (
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center gap-2 mb-3">
                            <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                            <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847]">
                                OUR CLIENTS
                            </h2>
                        </div>

                        {/* Divider with small orange icon */}
                        <div className="flex items-center justify-center gap-3">
                            <span className="h-px w-12 bg-slate-200" />
                            <span className="w-7 h-7 rounded bg-[#F26522] text-white flex items-center justify-center">
                                <Handshake className="w-4 h-4" />
                            </span>
                            <span className="h-px w-12 bg-slate-200" />
                        </div>
                    </div>
                )}

                {/* Logo Grid Slider */}
                <div className="overflow-hidden">
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                    >
                        {slides.map((group, slideIdx) => (
                            <div
                                key={slideIdx}
                                className="w-full shrink-0 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 border-t border-l border-slate-200"
                            >
                                {group.map((client, idx) => (
                                    <div
                                        key={client.id ?? idx}
                                        className="h-20 bg-white hover:bg-slate-50 border-r border-b border-slate-200 flex items-center justify-center p-4 transition-colors"
                                    >
                                        {client.image ? (
                                            <img
                                                src={client.image}
                                                alt={client.name}
                                                className="max-h-10 w-auto object-contain transition-all"
                                            />
                                        ) : (
                                            <span
                                                className={`text-xs sm:text-sm font-extrabold tracking-wider uppercase text-center ${
                                                    client.color || 'text-[#0B2847]'
                                                }`}
                                            >
                                                {client.name}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                {slides.length > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-6">
                        {slides.map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                onClick={() => setActiveSlide(idx)}
                                aria-label={`Slide ${idx + 1}`}
                                className={`h-2 rounded-full transition-all cursor-pointer ${
                                    activeSlide === idx ? 'w-6 bg-[#F26522]' : 'w-2 bg-slate-300'
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
