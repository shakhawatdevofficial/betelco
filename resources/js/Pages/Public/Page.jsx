import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function Page({ page }) {
    return (
        <PublicLayout>
            <Head title={page.meta_title || `${page.title} - Betelco`}>
                {page.meta_keywords && <meta name="keywords" content={page.meta_keywords} />}
                {page.meta_description && <meta name="description" content={page.meta_description} />}
            </Head>

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">{page.title}</h1>
            </div>

            <section className="py-14 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div
                        className="rich-content text-sm sm:text-base text-slate-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: page.content || '' }}
                    />
                </div>
            </section>
        </PublicLayout>
    );
}
