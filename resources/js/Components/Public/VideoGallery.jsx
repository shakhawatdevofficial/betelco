import { Play } from 'lucide-react';

export default function VideoGallery({ videos = [] }) {
    if (!videos.length) return null;

    return (
        <section className="py-12 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {videos.map((v) => (
                        <a
                            key={v.id}
                            href={v.video_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative h-52 sm:h-56 rounded-lg overflow-hidden bg-slate-900 group shadow-sm block"
                        >
                            {v.thumbnail && (
                                <img
                                    src={v.thumbnail}
                                    alt={v.title}
                                    className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                                />
                            )}
                            <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center p-4 text-center">
                                <span
                                    aria-label={v.title}
                                    className="w-12 h-12 rounded-full bg-white/90 group-hover:bg-[#F26522] text-[#0B2847] group-hover:text-white flex items-center justify-center shadow-lg transition-colors mb-2"
                                >
                                    <Play className="w-5 h-5 ml-0.5" />
                                </span>
                                <p className="text-white font-bold text-sm tracking-wide">{v.title}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
