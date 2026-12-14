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

                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-12">
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/products?category=${cat.slug}`}
                            className="flex flex-col items-center group"
                        >
                            <div className="w-28 h-28 flex items-center justify-center mb-4">
                                {cat.image ? (
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <Zap
                                        className="w-14 h-14 text-slate-600 group-hover:text-[#F26522] transition-colors"
                                        strokeWidth={1.5}
                                    />
                                )}
                            </div>
                            <p className="text-xs sm:text-sm font-medium text-slate-600 group-hover:text-[#F26522] transition-colors">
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
