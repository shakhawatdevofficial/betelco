import { Head, Link } from '@inertiajs/react';
import {
    Wrench,
    Settings,
    ClipboardCheck,
    Building2,
    ShieldCheck,
    Zap,
    Layers,
    Flame,
    Factory,
    ArrowRight,
} from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

const iconMap = {
    Wrench,
    Settings,
    ClipboardCheck,
    Building2,
    ShieldCheck,
    Zap,
    Layers,
    Flame,
    Factory,
};

export default function Services({ services = [] }) {
    return (
        <PublicLayout>
            <Head title="Services - Betelco" />

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">Our Services</h1>
                <p className="text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                    Comprehensive electrical engineering, installation, maintenance, and manufacturing services.
                </p>
            </div>

            <section className="py-14 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map((service) => {
                            const Icon = iconMap[service.icon] || Wrench;
                            return (
                                <Link
                                    key={service.id}
                                    href={`/services/${service.slug}`}
                                    className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg hover:border-[#F26522]/50 transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#F26522] group-hover:bg-[#F26522] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                                            <Icon className="w-6 h-6" strokeWidth={1.8} />
                                        </div>
                                        <h2 className="text-base font-extrabold text-[#0B2847] group-hover:text-[#F26522] transition-colors mb-2">
                                            {service.name}
                                        </h2>
                                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                            {service.short_description}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs font-bold text-[#F26522]">
                                        <span>Read More</span>
                                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
