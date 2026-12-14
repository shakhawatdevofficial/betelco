import { useState } from 'react';
import { Play, X } from 'lucide-react';

export default function FounderMessage({ founder }) {
    const [videoOpen, setVideoOpen] = useState(false);

    if (!founder) return null;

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
                        onClick={() => founder.video_url && setVideoOpen(true)}
                        aria-label="Play Founder Message"
                        className="w-16 h-16 rounded-full border-2 border-white bg-black/30 hover:bg-[#F26522] hover:border-[#F26522] text-white flex items-center justify-center shadow-xl transition-colors cursor-pointer"
                    >
                        <Play className="w-7 h-7 ml-1 fill-white" />
                    </button>
                </div>
            </div>

            {/* Video Modal */}
            {videoOpen && founder.video_url && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                    <div className="relative w-full max-w-3xl aspect-video bg-black rounded-xl overflow-hidden">
                        <button
                            type="button"
                            onClick={() => setVideoOpen(false)}
                            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#F26522] cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <iframe
                            src={founder.video_url}
                            title="Founder Message Video"
                            className="w-full h-full"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
