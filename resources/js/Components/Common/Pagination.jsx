import { Link } from '@inertiajs/react';

export default function Pagination({ links = [] }) {
    if (!links || links.length <= 3) return null;

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-t border-slate-200 bg-slate-50">
            <div className="flex flex-wrap items-center gap-1">
                {links.map((link, idx) => {
                    if (!link.url) {
                        return (
                            <span
                                key={idx}
                                className="px-3 py-1.5 text-xs font-medium text-slate-400 bg-white border border-slate-200 rounded-lg cursor-not-allowed"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    }

                    return (
                        <Link
                            key={idx}
                            href={link.url}
                            preserveScroll
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                                link.active
                                    ? 'bg-[#F26522] text-white border-[#F26522]'
                                    : 'bg-white text-[#0B2847] border-slate-200 hover:bg-slate-100'
                            }`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                })}
            </div>
        </div>
    );
}
