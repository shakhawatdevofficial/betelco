import { Link } from '@inertiajs/react';
import {
    Zap,
    Wrench,
    ToggleRight,
    Droplets,
    ClipboardCheck,
    BatteryCharging,
    PenTool,
    Settings,
    ShieldCheck,
    Award,
    Clock,
    CheckCircle2,
} from 'lucide-react';

const icons = [Zap, Wrench, ToggleRight, Droplets, ClipboardCheck, BatteryCharging, PenTool, Settings];
const iconMap = {
    Zap,
    Wrench,
    ToggleRight,
    Droplets,
    ClipboardCheck,
    BatteryCharging,
    PenTool,
    Settings,
    ShieldCheck,
    Award,
    Clock,
    CheckCircle2,
};

export default function WhyChooseUs({ items = [] }) {
    if (!items.length) return null;

    return (
        <section className="py-16 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847] mb-3">
                    WHY CHOOSE US
                </h2>
                <div className="flex items-center justify-center gap-3 mb-10">
                    <span className="h-px w-12 bg-slate-200" />
                    <span className="w-6 h-6 rounded bg-[#F26522] text-white flex items-center justify-center">
                        <Zap className="w-3.5 h-3.5" />
                    </span>
                    <span className="h-px w-12 bg-slate-200" />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 mb-10">
                    {items.map((item, idx) => {
                        const Icon = (item.icon && iconMap[item.icon]) || icons[idx % icons.length];
                        return (
                            <div
                                key={item.id ?? idx}
                                className="aspect-square rounded-2xl bg-[#FCEE21] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col items-center justify-center text-center"
                            >
                                <Icon className="w-10 h-10 text-slate-900 mb-3" strokeWidth={1.8} />
                                <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-slate-900 leading-snug">
                                    {item.title}
                                </p>
                            </div>
                        );
                    })}
                </div>

                <Link
                    href="/services"
                    className="inline-block bg-[#F26522] hover:bg-[#d95417] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded shadow-xs transition-colors"
                >
                    EXPLORE MORE
                </Link>
            </div>
        </section>
    );
}
