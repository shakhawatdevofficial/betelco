import { ClipboardPen, Layers, Factory, FlaskConical, Truck, ArrowRight } from 'lucide-react';

const iconMap = { ClipboardPen, Layers, Factory, FlaskConical, Truck };

export default function ManufacturingProcess({ steps = [] }) {
    if (!steps.length) return null;

    return (
        <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center justify-center gap-2 mb-2">
                        <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847]">
                            OUR MANUFACTURING PROCESS
                        </h2>
                    </div>
                    <p className="text-slate-600 text-sm sm:text-base">
                        From design to delivery, we ensure quality at every step.
                    </p>
                </div>

                <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-6 lg:gap-4">
                    {steps.map((step, idx) => {
                        const Icon = iconMap[step.icon] || ClipboardPen;
                        return (
                            <div key={step.id ?? idx} className="flex items-center gap-4">
                                <div className="flex flex-col items-center text-center w-36">
                                    <div className="w-20 h-20 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-[#F26522]/40 transition-all flex items-center justify-center mb-3">
                                        <Icon className="w-8 h-8 text-[#F26522]" strokeWidth={1.7} />
                                    </div>
                                    <p className="text-sm font-bold text-[#0B2847] leading-tight">
                                        {step.title}
                                        {step.subtitle && (
                                            <>
                                                <br />
                                                {step.subtitle}
                                            </>
                                        )}
                                    </p>
                                </div>

                                {idx < steps.length - 1 && (
                                    <ArrowRight className="hidden lg:block w-5 h-5 text-[#F26522] shrink-0 -mt-8" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
