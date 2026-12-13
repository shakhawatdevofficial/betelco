import { useEffect, useRef, useState } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function ProductSection({ products = [] }) {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [cardWidth, setCardWidth] = useState(0);
    const cardRef = useRef(null);

    const items = products.length ? [...products, ...products] : [];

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
        if (paused || products.length <= 1) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % products.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [paused, products.length]);

    if (!products.length) return null;

    const prevSlide = () => setIndex((prev) => (prev - 1 + products.length) % products.length);
    const nextSlide = () => setIndex((prev) => (prev + 1) % products.length);

    return (
        <section
            className="py-16 bg-slate-50 overflow-hidden"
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
                                OUR PRODUCTS
                            </h2>
                        </div>
                        <p className="text-slate-600 text-sm sm:text-base">
                            A complete range of transformers designed for safety, efficiency and long service life.
                        </p>
                    </div>

                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 border border-[#F26522] text-[#F26522] hover:bg-[#F26522] hover:text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                    >
                        <span>View All Products</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {/* Slider */}
                <div className="relative">
                    <button
                        type="button"
                        onClick={prevSlide}
                        aria-label="Previous Products"
                        className="flex absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 text-[#F26522] hover:bg-[#F26522] hover:text-white items-center justify-center transition-colors cursor-pointer"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{ transform: `translateX(-${index * cardWidth}px)` }}
                        >
                            {items.map((product, idx) => (
                                <div
                                    key={`${product.id}-${idx}`}
                                    ref={idx === 0 ? cardRef : null}
                                    className="w-full sm:w-1/2 lg:w-1/4 shrink-0 px-2.5"
                                >
                                    <Link
                                        href={`/products/${product.slug}`}
                                        className="group block rounded-xl overflow-hidden border border-slate-100 bg-white shadow-sm hover:shadow-md transition-all duration-300"
                                    >
                                        <div className="h-44 overflow-hidden">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                        <div className="p-4 flex items-center justify-between gap-2">
                                            <h3 className="text-sm font-bold text-[#0B2847] group-hover:text-[#F26522] transition-colors">
                                                {product.name}
                                            </h3>
                                            <span className="w-7 h-7 rounded-full bg-[#F26522] text-white flex items-center justify-center shrink-0 group-hover:bg-[#d95417] transition-colors">
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </span>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next Products"
                        className="flex absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-md border border-slate-100 text-[#F26522] hover:bg-[#F26522] hover:text-white items-center justify-center transition-colors cursor-pointer"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </section>
    );
}
