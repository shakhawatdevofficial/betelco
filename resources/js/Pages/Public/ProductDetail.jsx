import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function ProductDetail({ product }) {
    return (
        <PublicLayout>
            <Head title={product.meta_title || `${product.name} - Betelco`}>
                {product.meta_keywords && <meta name="keywords" content={product.meta_keywords} />}
                {product.meta_description && <meta name="description" content={product.meta_description} />}
            </Head>

            <section className="py-14 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2847] hover:text-[#F26522] mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Products
                    </Link>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8">
                        <div className="md:col-span-6">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-72 object-cover rounded-xl shadow-sm"
                            />
                        </div>
                        <div className="md:col-span-6 space-y-4">
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2847]">
                                {product.name}
                            </h1>
                            {product.short_description ? (
                                <div
                                    className="rich-content text-sm text-slate-600 leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: product.short_description }}
                                />
                            ) : (
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Engineered with high-grade materials and strict quality control in compliance with ISO and BSTI standards.
                                </p>
                            )}
                            <div className="pt-2">
                                <Link
                                    href={`/quote?product=${encodeURIComponent(product.name)}`}
                                    className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-bold px-6 py-3 rounded-lg shadow-xs transition-colors"
                                >
                                    <span>Request a Quote</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
