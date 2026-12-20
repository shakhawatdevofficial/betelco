import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, MapPin, Building2, Zap } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function ProjectDetail({ project }) {
    return (
        <PublicLayout>
            <Head title={project.meta_title || `${project.title} - Betelco`}>
                {project.meta_keywords && <meta name="keywords" content={project.meta_keywords} />}
                {project.meta_description && <meta name="description" content={project.meta_description} />}
            </Head>

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">{project.title}</h1>
                {project.location && (
                    <p className="text-sm text-slate-300 mt-2 inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#F26522]" />
                        {project.location}
                    </p>
                )}
            </div>

            <section className="py-14 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F26522] hover:underline mb-6"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Home
                    </Link>

                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                        {project.image && (
                            <div className="h-72 sm:h-96 bg-slate-100 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        <div className="p-6 sm:p-8 space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-slate-100">
                                {project.capacity && (
                                    <div className="flex items-start gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#F26522] flex items-center justify-center shrink-0">
                                            <Zap className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase text-slate-400">Capacity / Scope</p>
                                            <p className="text-sm font-bold text-[#0B2847]">{project.capacity}</p>
                                        </div>
                                    </div>
                                )}
                                {project.location && (
                                    <div className="flex items-start gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#F26522] flex items-center justify-center shrink-0">
                                            <MapPin className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase text-slate-400">Location</p>
                                            <p className="text-sm font-bold text-[#0B2847]">{project.location}</p>
                                        </div>
                                    </div>
                                )}
                                {project.client && (
                                    <div className="flex items-start gap-3">
                                        <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#F26522] flex items-center justify-center shrink-0">
                                            <Building2 className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold uppercase text-slate-400">Client</p>
                                            <p className="text-sm font-bold text-[#0B2847]">{project.client}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {project.description ? (
                                <div
                                    className="rich-content text-slate-700 leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: project.description }}
                                />
                            ) : (
                                <p className="text-sm text-slate-500">
                                    Project successfully delivered by Bengal Telecommunication &amp; Electric Corp. (Pvt.) Ltd.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
