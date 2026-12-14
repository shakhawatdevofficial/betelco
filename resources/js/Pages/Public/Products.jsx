import { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function Products({ products = [], categories = [], activeCategory = 'all' }) {
    const [selected, setSelected] = useState(activeCategory);

    useEffect(() => {
        setSelected(activeCategory);
    }, [activeCategory]);

    const filtered =
        selected === 'all'
            ? products
            : products.filter((p) => p.category?.slug === selected);

    return (
        <PublicLayout>
            <Head title="Products - Betelco" />

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">Our Products</h1>
                <p className="text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                    Complete range of transformers, switchgear, substations, generators, and solar solutions.
                </p>
            </div>

            <section className="py-14 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {selected === 'all' ? (
                        <>
                            <div className="text-center mb-10">
                                <h2 className="text-2xl font-extrabold text-[#0B2847]">Product Categories</h2>
                                <p className="text-sm text-slate-500 mt-1">Select a category to explore our products.</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setSelected(cat.slug)}
                                        className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#F26522]/50 transition-all cursor-pointer"
                                    >
                                        <div className="h-48 bg-slate-100 overflow-hidden flex items-center justify-center">
                                            {cat.image ? (
                                                <img
                                                    src={cat.image}
                                                    alt={cat.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            ) : (
                                                <span className="text-3xl font-extrabold text-slate-300 uppercase">
                                                    {cat.name.slice(0, 2)}
                                                </span>
                                            )}
                                        </div>
                                        <div className="p-5 flex items-center justify-between">
                                            <h3 className="text-base font-extrabold text-[#0B2847] group-hover:text-[#F26522] transition-colors uppercase">
                                                {cat.name}
                                            </h3>
                                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#F26522] group-hover:translate-x-1 transition-all" />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Back to Categories + Selected Category Title */}
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                <div>
                                    <button
                                        type="button"
                                        onClick={() => setSelected('all')}
                                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F26522] hover:underline cursor-pointer mb-1"
                                    >
                                        ← All Categories
                                    </button>
                                    <h2 className="text-2xl font-extrabold text-[#0B2847] uppercase">
                                        {categories.find((c) => c.slug === selected)?.name || selected}
                                    </h2>
                                </div>
                            </div>

                            {/* Products Table */}
                            <div className="border border-slate-200 divide-y divide-slate-200">
                        {filtered.map((product) => (
                            <div
                                key={product.id}
                                className="grid grid-cols-1 md:grid-cols-12 items-center"
                            >
                                {/* Left: Image */}
                                <div className="md:col-span-5 p-4 md:border-r border-slate-200 flex items-center justify-center bg-slate-50/50">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-56 object-cover"
                                    />
                                </div>

                                {/* Right: Details + Quote Button */}
                                <div className="md:col-span-7 p-6 sm:p-8 space-y-3">
                                    <h3 className="text-lg font-extrabold uppercase text-[#0B2847]">
                                        {product.name}
                                    </h3>

                                    {product.short_description ? (
                                        <div
                                            className="rich-content text-sm text-slate-600 leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: product.short_description }}
                                        />
                                    ) : (
                                        <p className="text-sm text-slate-600">
                                            Engineered with high-grade materials and strict quality control in compliance with ISO and BSTI standards.
                                        </p>
                                    )}

                                    <div className="pt-2">
                                        <Link
                                            href={`/quote?product=${encodeURIComponent(product.name)}`}
                                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded shadow-xs transition-colors"
                                        >
                                            <span>Get a Quote</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {!filtered.length && (
                            <div className="py-12 text-center text-sm text-slate-500">
                                No products found in this category.
                            </div>
                        )}
                    </div>
                        </>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
