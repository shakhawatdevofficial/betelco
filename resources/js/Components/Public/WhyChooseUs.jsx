import { Check } from 'lucide-react';

export default function WhyChooseUs({ items = [] }) {
    if (!items.length) return null;

    return (
        <section className="relative py-16 bg-slate-50 overflow-hidden">
            <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[45%] pointer-events-none">
                <img
                    src="/images/banner/Industrial Transformer at Betelco Factory.png"
                    alt=""
                    className="w-full h-full object-cover object-center opacity-40 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/50 to-transparent" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl">
                    <div className="flex items-center gap-2 mb-6">
                        <span className="text-[#F26522] font-extrabold text-xl leading-none">/</span>
                        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847]">
                            WHY CHOOSE BETELCO
                        </h2>
                    </div>

                    <ul className="space-y-4">
                        {items.map((item) => (
                            <li key={item.id ?? item.title} className="flex items-center gap-3.5">
                                <span className="w-7 h-7 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                                    <Check className="w-4 h-4 text-[#F26522]" strokeWidth={3} />
                                </span>
                                <span className="text-base sm:text-lg font-semibold text-[#0B2847]">
                                    {item.title}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
