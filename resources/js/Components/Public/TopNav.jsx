import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Phone, Mail, MapPin, ChevronDown } from 'lucide-react';

export default function TopNav() {
    const { brochureUrl } = usePage().props;
    const [lang, setLang] = useState('EN');
    const [langOpen, setLangOpen] = useState(false);

    return (
        <div className="bg-[#0B2847] text-slate-200 text-xs border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2 py-2">
                    {/* Left: Contact Info */}
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                        <a
                            href="tel:+8801712345678"
                            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                            <Phone className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>+880 1712 345 678</span>
                        </a>

                        <a
                            href="mailto:info@betelco.com"
                            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                        >
                            <Mail className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>info@betelco.com</span>
                        </a>

                        <span className="hidden md:inline-flex items-center gap-1.5 text-slate-200">
                            <MapPin className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>Dhaka, Bangladesh</span>
                        </span>
                    </div>

                    {/* Right: Quick Links & Language Switcher */}
                    <div className="flex items-center gap-3 text-slate-200">
                        {brochureUrl ? (
                            <a href={brochureUrl} target="_blank" rel="noopener noreferrer" download className="hover:text-white transition-colors">
                                Brochure
                            </a>
                        ) : (
                            <Link href="/resources" className="hover:text-white transition-colors">
                                Brochure
                            </Link>
                        )}
                        <span className="text-white/30">|</span>
                        <Link href="/careers" className="hover:text-white transition-colors">
                            Careers
                        </Link>
                        <span className="text-white/30 hidden sm:inline">|</span>
                        <Link
                            href="/vendor-registration"
                            className="hidden sm:inline hover:text-white transition-colors"
                        >
                            Vendor Registration
                        </Link>
                        <span className="text-white/30">|</span>

                        {/* Language Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setLangOpen(!langOpen)}
                                className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                            >
                                <span>{lang}</span>
                                <ChevronDown className={`w-3 h-3 transition-transform ${langOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {langOpen && (
                                <div className="absolute right-0 mt-2 w-20 bg-white text-slate-800 rounded shadow-lg py-1 z-50 border border-slate-200">
                                    {['EN', 'BN'].map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => {
                                                setLang(item);
                                                setLangOpen(false);
                                            }}
                                            className={`block w-full text-left px-3 py-1 text-xs hover:bg-slate-100 ${
                                                lang === item ? 'font-semibold text-[#0B2847]' : ''
                                            }`}
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
