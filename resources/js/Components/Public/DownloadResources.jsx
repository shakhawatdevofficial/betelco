import { Download, FileText } from 'lucide-react';

export default function DownloadResources({ resources = [] }) {
    if (!resources.length) return null;

    return (
        <section className="pb-16 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-[#FFF6EE] border border-orange-100 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
                    <div className="w-full md:w-2/3">
                        <div className="flex items-center gap-2.5 mb-5">
                            <Download className="w-6 h-6 text-[#F26522]" strokeWidth={2.2} />
                            <h3 className="text-lg sm:text-xl font-extrabold tracking-wide uppercase text-[#F26522]">
                                DOWNLOAD RESOURCES
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {resources.map((item) => (
                                <a
                                    key={item.id ?? item.title}
                                    href={item.file_path || '/resources'}
                                    target={item.file_path ? '_blank' : undefined}
                                    rel={item.file_path ? 'noreferrer' : undefined}
                                    className="group flex items-center gap-3 bg-white/80 hover:bg-white rounded-xl px-4 py-3 border border-orange-100/80 shadow-xs hover:shadow-sm transition-all"
                                >
                                    <FileText className="w-5 h-5 text-[#F26522] shrink-0" />
                                    <span className="text-sm font-semibold text-[#0B2847] group-hover:text-[#F26522] transition-colors">
                                        {item.title}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="hidden sm:flex items-center justify-center shrink-0">
                        <div className="relative w-36 h-44 bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-300">
                            <div className="p-2.5 bg-white border-b border-slate-100">
                                <img src="/images/logo.png" alt="Betelco" className="h-4 w-auto object-contain" />
                            </div>
                            <img
                                src="/images/banner/Industrial Transformer at Betelco Factory.png"
                                alt="Betelco Brochure"
                                className="w-full h-32 object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
