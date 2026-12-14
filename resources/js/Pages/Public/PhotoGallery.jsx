import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { X } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function PhotoGallery({ photos = [], categories = [] }) {
    const [activeCategory, setActiveCategory] = useState('All');
    const [lightbox, setLightbox] = useState(null);
    const tabs = ['All', ...categories];

    const filtered =
        activeCategory === 'All'
            ? photos
            : photos.filter((p) => p.category === activeCategory);

    return (
        <PublicLayout>
            <Head title="Photo Gallery - Betelco" />

            <section className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl sm:text-4xl font-light text-[#E59838] mb-8">
                        Photo Gallery
                    </h1>

                    {/* Category Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-10 text-sm">
                        {tabs.map((cat) => {
                            const active = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`pb-1 transition-colors cursor-pointer ${
                                        active
                                            ? 'text-[#0B2847] font-semibold border-b-2 border-emerald-600'
                                            : 'text-[#E59838] hover:text-[#0B2847]'
                                    }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                    </div>

                    {/* 4-Column Photo Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {filtered.map((photo) => (
                            <button
                                key={photo.id}
                                type="button"
                                onClick={() => setLightbox(photo)}
                                className="group relative h-52 overflow-hidden bg-slate-100 cursor-pointer text-left"
                            >
                                <img
                                    src={photo.image}
                                    alt={photo.title || photo.category}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                {photo.title && (
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <p className="text-xs font-semibold text-white">{photo.title}</p>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    {!filtered.length && (
                        <p className="text-center text-sm text-slate-500 py-12">
                            No photos found in this category.
                        </p>
                    )}
                </div>
            </section>

            {/* Lightbox Modal */}
            {lightbox && (
                <div
                    onClick={() => setLightbox(null)}
                    className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
                >
                    <button
                        type="button"
                        onClick={() => setLightbox(null)}
                        className="absolute top-4 right-4 text-white hover:text-[#F26522] cursor-pointer"
                    >
                        <X className="w-7 h-7" />
                    </button>
                    <img
                        src={lightbox.image}
                        alt={lightbox.title || ''}
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[85vh] max-w-full rounded-lg shadow-2xl"
                    />
                </div>
            )}
        </PublicLayout>
    );
}
