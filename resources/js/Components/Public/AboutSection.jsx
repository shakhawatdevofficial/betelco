import { Link } from '@inertiajs/react';

export default function AboutSection({ about }) {
    if (!about) return null;

    return (
        <section className="py-16 sm:py-20 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Centered Heading */}
                <div className="text-center mb-14">
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide uppercase text-slate-600">
                        ABOUT US
                    </h2>
                </div>

                {/* Split Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left: Orange Square Frame + Overlapping 3-Photo Collage */}
                    <div className="lg:col-span-6 relative flex justify-center lg:justify-end pr-0 lg:pr-6">
                        {/* Orange Border Frame */}
                        <div className="relative w-72 sm:w-80 h-80 sm:h-96 border-4 border-[#F26522] ml-10 sm:ml-14">
                            {/* Top-Left Photo */}
                            <img
                                src={about.main_image}
                                alt={about.title}
                                className="absolute -left-12 sm:-left-16 top-4 w-40 sm:w-44 h-44 sm:h-48 object-cover shadow-md"
                            />
                            {/* Middle-Right Photo */}
                            <img
                                src={about.secondary_image}
                                alt="Betelco Workshop"
                                className="absolute right-3 sm:right-4 top-12 w-44 sm:w-48 h-36 sm:h-40 object-cover shadow-md"
                            />
                            {/* Bottom-Left Photo */}
                            <img
                                src="/images/banner/Sunset Power Transformer Substation.png"
                                alt="Betelco Engineering"
                                className="absolute -left-6 sm:-left-8 bottom-4 w-52 sm:w-60 h-36 sm:h-40 object-cover shadow-md"
                            />
                        </div>
                    </div>

                    {/* Right: Welcome Text */}
                    <div className="lg:col-span-6 space-y-3">
                        <p className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-slate-800">
                            WELCOME TO
                        </p>
                        <h3 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#F26522] tracking-wide">
                            BETELCO
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed pt-3 max-w-lg">
                            {about.description}
                        </p>
                        <div className="pt-3">
                            <Link
                                href={about.button_url || '/about'}
                                className="inline-block text-xs font-semibold text-[#F26522] underline underline-offset-4 hover:text-[#d95417] transition-colors"
                            >
                                Read More
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
