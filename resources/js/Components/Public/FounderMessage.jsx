import { useState } from 'react';
import { Play, X } from 'lucide-react';

function getEmbedUrl(url) {
    if (!url) return '';
    try {
        const parsed = new URL(url);
        let videoId = '';
        if (parsed.hostname.includes('youtu.be')) {
            videoId = parsed.pathname.slice(1);
        } else if (parsed.hostname.includes('youtube.com')) {
            if (parsed.pathname.startsWith('/embed/')) {
                videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0];
            } else {
                videoId = parsed.searchParams.get('v') || '';
            }
        }
        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
        }
    } catch {
        // Return original URL if parsing fails
    }
    return url;
}

export default function FounderMessage({ founder }) {
    const [videoOpen, setVideoOpen] = useState(false);

    if (!founder) return null;

    const embedUrl = getEmbedUrl(founder.video_url);

    return (
        <section className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Dark Charcoal */}
            <div className="bg-[#2b2b2b] text-white px-6 sm:px-12 lg:px-16 py-14 flex flex-col justify-center">
                <h2 className="text-2xl sm:text-3xl font-light mb-4 leading-tight">
                    <span className="text-[#F26522] font-bold">{founder.title_highlight}</span>
                    <br />
                    <span className="text-slate-400 font-bold">{founder.title}</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-lg">
                    {founder.message}
                </p>
            </div>

            {/* Right Video/Photo */}
            <div className="relative h-72 sm:h-80 lg:h-auto min-h-[300px] bg-slate-900 overflow-hidden group">
                <img
                    src={founder.image}
                    alt={`${founder.title_highlight} ${founder.title}`}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-amber-900/35 flex items-center justify-center">
                    <button
                        type="button"
                        onClick={() => setVideoOpen(true)}
                        aria-label="Play Founder Message"
                        className="w-16 h-16 rounded-full border-2 border-white bg-black/30 hover:bg-[#F26522] hover:border-[#F26522] text-white flex items-center justify-center shadow-xl transition-colors cursor-pointer"
                    >
                        <Play className="w-7 h-7 ml-1 fill-white" />
                    </button>
                </div>
            </div>

            {/* Video Modal */}
            {videoOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
                    onClick={() => setVideoOpen(false)}
                >
                    <div
                        className="relative w-full max-w-3xl bg-white rounded-md shadow-2xl p-4 sm:p-6 pt-10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setVideoOpen(false)}
                            aria-label="Close Video"
                            className="absolute top-2.5 right-3 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <div className="w-full aspect-video bg-black overflow-hidden flex items-center justify-center">
                            {embedUrl ? (
                                <iframe
                                    src={embedUrl}
                                    title="Founder Message Video"
                                    className="w-full h-full"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            ) : (
                                <p className="text-slate-300 text-sm px-6 text-center">
                                    No video URL configured yet. Please add a YouTube video URL in the Admin Panel under Founder&apos;s Message.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
