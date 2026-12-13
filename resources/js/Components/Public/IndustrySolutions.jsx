import { Link } from '@inertiajs/react';
import { Zap, Cog, Building2, Sun, RadioTower } from 'lucide-react';

const iconMap = { Zap, Cog, Building2, Sun, RadioTower };

export default function IndustrySolutions({ solutions = [] }) {
    if (!solutions.length) return null;

    return (
        <section className="relative bg-[#07213D] text-white overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-full lg:w-[38%] pointer-events-none">
                <img
                    src="/images/cta.png"
                    alt="Power Transmission Tower"
                    className="w-full h-full object-cover object-center opacity-45 lg:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#07213D]/30 via-[#07213D]/80 to-[#07213D]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 lg:pl-16">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                            <span className="text-xs font-bold tracking-widest uppercase text-slate-200">
                                INDUSTRY SOLUTIONS
                            </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-bold leading-tight mb-3">
                            Powering Key Industries
                        </h2>
                        <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                            Customized and reliable transformer solutions to meet the unique needs of different industries.
                        </p>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center gap-y-6 lg:divide-x lg:divide-white/20">
                            {solutions.map((item) => {
                                const Icon = iconMap[item.icon] || Zap;
                                return (
                                    <Link
                                        key={item.id ?? item.name}
                                        href={`/solutions/${item.slug}`}
                                        className="group text-center px-3 py-1 transition-transform hover:-translate-y-0.5 lg:flex-1"
                                    >
                                        <Icon
                                            className="w-8 h-8 text-white mx-auto mb-2.5 group-hover:text-[#F26522] transition-colors"
                                            strokeWidth={1.6}
                                        />
                                        <p className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#F26522] transition-colors leading-snug">
                                            {item.name}
                                        </p>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
