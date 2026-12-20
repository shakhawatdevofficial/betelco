import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function ServiceDetail({ service }) {
    return (
        <PublicLayout>
            <Head title={service.meta_title || `${service.name} - Betelco`}>
                {service.meta_keywords && <meta name="keywords" content={service.meta_keywords} />}
                {service.meta_description && <meta name="description" content={service.meta_description} />}
            </Head>

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-2xl sm:text-4xl font-extrabold">{service.name}</h1>
                {service.short_description && (
                    <p className="text-sm text-slate-300 mt-2 max-w-2xl mx-auto">
                        {service.short_description}
                    </p>
                )}
            </div>

            <section className="py-14 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2847] hover:text-[#F26522] mb-6"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Services
                    </Link>

                    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8">
                        <div
                            className="rich-content text-sm sm:text-base text-slate-700 leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: service.description || '' }}
                        />

                        <div className="mt-8 pt-6 border-t border-slate-200">
                            <Link
                                href="/quote"
                                className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-bold px-6 py-3 rounded-lg shadow-xs transition-colors"
                            >
                                <span>Request a Quote</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
