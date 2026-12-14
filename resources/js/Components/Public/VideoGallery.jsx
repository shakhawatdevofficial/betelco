import { Play } from 'lucide-react';

const videos = [
    {
        title: 'TheBetelcoStory',
        image: '/images/banner/Industrial Transformer Manufacturing Hall.png',
    },
    {
        title: '24/7 CUSTOMER SERVICE',
        image: '/images/banner/Industrial Transformer at Betelco Factory.png',
    },
    {
        title: 'Quality Engineering',
        image: '/images/banner/Sunset Power Transformer Substation.png',
    },
    {
        title: 'Betelco Events & Expo',
        image: '/images/banner/Industrial Transformer Manufacturing Hall.png',
    },
];

export default function VideoGallery() {
    return (
        <section className="py-12 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {videos.map((v) => (
                        <div
                            key={v.title}
                            className="relative h-52 sm:h-56 rounded-lg overflow-hidden bg-slate-900 group shadow-sm"
                        >
                            <img
                                src={v.image}
                                alt={v.title}
                                className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center p-4 text-center">
                                <button
                                    type="button"
                                    aria-label={v.title}
                                    className="w-12 h-12 rounded-full bg-white/90 hover:bg-[#F26522] text-[#0B2847] hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer mb-2"
                                >
                                    <Play className="w-5 h-5 ml-0.5" />
                                </button>
                                <p className="text-white font-bold text-sm tracking-wide">{v.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
