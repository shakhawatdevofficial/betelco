import { Link } from '@inertiajs/react';
import { Factory, Users, Handshake, Award, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const iconMap = {
    Factory,
    Users,
    Handshake,
    Award,
    ShieldCheck,
    Zap,
};

export default function AboutSection({ about }) {
    if (!about) return null;

    const stats = about.stats || [];

    return (
        <section className="py-16 sm:py-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left: Image Collage */}
                    <div className="lg:col-span-5 relative pb-8 sm:pb-10">
                        <div className="relative rounded-2xl">
                            <div className="hidden sm:block absolute -top-3 -right-3 w-36 h-36 border-t-4 border-r-4 border-[#F26522] rounded-tr-2xl pointer-events-none" />
                            <img
                                src={about.main_image}
                                alt={about.title}
                                className="w-full h-64 sm:h-72 object-cover rounded-2xl shadow-md"
                            />
                        </div>

                        {/* Experience Badge */}
                        <div className="absolute bottom-0 left-3 sm:left-4 bg-[#F26522] text-white rounded-xl px-5 py-4 shadow-xl text-center z-10">
                            <p className="text-3xl font-extrabold leading-none">{about.badge_value}</p>
                            <p className="text-xs font-medium mt-1 leading-tight max-w-[90px]">
                                {about.badge_label}
                            </p>
                        </div>

                        {/* Overlapping Secondary Image */}
                        <div className="absolute -bottom-2 right-2 sm:right-4 w-44 sm:w-52 rounded-xl overflow-hidden border-4 border-white shadow-xl z-10">
                            <img
                                src={about.secondary_image}
                                alt="Betelco Facility"
                                className="w-full h-28 sm:h-32 object-cover"
                            />
                        </div>
                    </div>

                    {/* Right: Content & Stats */}
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                            <span className="text-xs font-bold tracking-widest uppercase text-[#0B2847]">
                                {about.eyebrow}
                            </span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2847] leading-tight mb-4">
                            {about.title}
                        </h2>

                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                            {about.description}
                        </p>

                        {/* Learn More Button */}
                        <div className="mb-8 text-center lg:text-left">
                            <Link
                                href={about.button_url || '/about'}
                                className="inline-flex items-center gap-2 border border-[#F26522] text-[#F26522] hover:bg-[#F26522] hover:text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
                            >
                                <span>{about.button_text || 'Learn More'}</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-0 sm:divide-x sm:divide-slate-200">
                            {stats.map((stat, idx) => {
                                const Icon = iconMap[stat.icon] || Factory;
                                return (
                                    <div key={idx} className="text-center px-3 sm:flex-1">
                                        <Icon className="w-7 h-7 text-[#F26522] mx-auto mb-1.5" strokeWidth={1.7} />
                                        <p className="text-xl sm:text-2xl font-extrabold text-[#0B2847]">
                                            {stat.value}
                                        </p>
                                        <p className="text-xs text-slate-600 leading-tight mt-0.5">
                                            {stat.label}
                                            <br />
                                            {stat.sublabel}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
