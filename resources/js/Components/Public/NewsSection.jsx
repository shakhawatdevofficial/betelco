import { Link } from '@inertiajs/react';
import { Calendar } from 'lucide-react';

export default function NewsSection({ news = [] }) {
    if (!news.length) return null;

    const featured = news[0];
    const recent = news.slice(1, 4);

    return (
        <section className="py-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center gap-2 mb-8">
                    <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847]">
                        NEWS &amp; UPDATES
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Featured News */}
                    <Link
                        href={`/news/${featured.slug}`}
                        className="lg:col-span-7 group grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all"
                    >
                        <div className="sm:col-span-6 h-48 overflow-hidden rounded-xl">
                            <img
                                src={featured.image}
                                alt={featured.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                        <div className="sm:col-span-6 space-y-3">
                            <span className="inline-block bg-[#F26522] text-white text-xs font-semibold px-3 py-1 rounded-md">
                                {featured.category || 'Company News'}
                            </span>
                            <h3 className="text-lg font-bold text-[#0B2847] group-hover:text-[#F26522] transition-colors leading-snug">
                                {featured.title}
                            </h3>
                            <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                                <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
                                <span>{featured.published_date || featured.date}</span>
                            </p>
                        </div>
                    </Link>

                    {/* Recent News List */}
                    <div className="lg:col-span-5 divide-y divide-slate-200 bg-white rounded-2xl px-5 py-2 border border-slate-100 shadow-sm">
                        {recent.map((item) => (
                            <Link
                                key={item.id}
                                href={`/news/${item.slug}`}
                                className="group flex items-center gap-4 py-3.5"
                            >
                                <div className="w-20 h-14 rounded-lg overflow-hidden shrink-0">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-sm font-bold text-[#0B2847] group-hover:text-[#F26522] transition-colors line-clamp-1">
                                        {item.title}
                                    </h4>
                                    <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                                        <Calendar className="w-3.5 h-3.5 text-[#F26522]" />
                                        <span>{item.published_date || item.date}</span>
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
