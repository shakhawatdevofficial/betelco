import { Link } from '@inertiajs/react';
import { Zap } from 'lucide-react';

export default function WhatWeHave({ categories = [] }) {
    if (!categories.length) return null;

    return (
        <section className="py-16 bg-[#f4f4f4]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847] mb-3">
                    WHAT WE HAVE
                </h2>
                <div className="flex items-center justify-center gap-3 mb-12">
                    <span className="h-px w-12 bg-slate-300" />
                    <span className="w-6 h-6 rounded bg-[#F26522] text-white flex items-center justify-center">
                        <Zap className="w-3.5 h-3.5" />
                    </span>
                    <span className="h-px w-12 bg-slate-300" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 mb-10">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            className="flex flex-col items-center group"
                        >
                            <div className="w-24 h-24 rounded-2xl bg-white border border-slate-200 shadow-xs group-hover:border-[#F26522] flex items-center justify-center mb-3 p-3 transition-colors overflow-hidden">
                                {cat.image ? (
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <Zap
                                        className="w-10 h-10 text-slate-700 group-hover:text-[#F26522] transition-colors"
                                        strokeWidth={1.6}
                                    />
                                )}
                            </div>
                            <p className="text-xs sm:text-sm font-semibold text-[#0B2847] group-hover:text-[#F26522] transition-colors">
                                {cat.name}
                            </p>
                        </Link>
                    ))}
                </div>

                <Link
                    href="/products"
                    className="inline-block bg-[#F26522] hover:bg-[#d95417] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded shadow-xs transition-colors"
                >
                    EXPLORE MORE
                </Link>
            </div>
        </section>
    );
}
