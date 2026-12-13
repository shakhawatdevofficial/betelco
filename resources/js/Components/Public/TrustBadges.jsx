import { ShieldCheck, Zap, Settings, Headphones, Leaf, Award, CheckCircle2, Factory } from 'lucide-react';

const iconMap = {
    ShieldCheck,
    Zap,
    Settings,
    Headphones,
    Leaf,
    Award,
    CheckCircle2,
    Factory,
};

export default function TrustBadges({ badges = [] }) {
    if (!badges.length) return null;

    return (
        <section className="relative z-30 -mt-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="bg-white rounded-xl shadow-lg border border-slate-100 py-5 px-4 sm:px-6">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center gap-y-4 lg:divide-x lg:divide-slate-200">
                        {badges.map((item) => {
                            const Icon = iconMap[item.icon] || ShieldCheck;
                            return (
                                <div
                                    key={item.id ?? item.title}
                                    className="flex items-center justify-center gap-3 px-3 lg:flex-1"
                                >
                                    <Icon className="w-8 h-8 text-[#F26522] shrink-0" strokeWidth={1.7} />
                                    <div className="text-left leading-tight">
                                        <p className="text-sm font-bold text-[#0B2847]">{item.title}</p>
                                        {item.subtitle && (
                                            <p className="text-sm font-bold text-[#0B2847]">{item.subtitle}</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
