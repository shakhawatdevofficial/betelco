import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Search, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ transparent = false }) {
    const { url, props } = usePage();
    const rawNavItems = props?.navItems || [];
    const productCategories = props?.productCategories || [];
    const [mobileOpen, setMobileOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navItems = rawNavItems.map((item) => {
        if (item.label?.toLowerCase() === 'products' && productCategories.length > 0) {
            return {
                ...item,
                children: productCategories.map((cat) => ({
                    label: cat.name,
                    href: `/products?category=${cat.slug}`,
                })),
            };
        }
        return item;
    });

    const isActive = (href) => {
        if (href === '/') return url === '/';
        return url.startsWith(href);
    };

    return (
        <nav
            className={`transition-all duration-300 ${
                transparent
                    ? scrolled
                        ? 'fixed top-0 inset-x-0 z-40 bg-[#0B2847]/95 backdrop-blur-sm shadow-md'
                        : 'absolute top-0 inset-x-0 z-40 bg-transparent'
                    : 'bg-white border-b border-slate-100 shadow-sm sticky top-0 z-40'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center shrink-0">
                        <img
                            src={props?.siteSettings?.logo || '/images/logo.png'}
                            alt={props?.siteSettings?.site_title || 'Betelco'}
                            className={`h-10 sm:h-11 w-auto object-contain ${
                                transparent ? 'bg-white/95 rounded px-2 py-1' : ''
                            }`}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-7">
                        {navItems.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <div key={item.label} className="relative group">
                                    <Link
                                        href={item.href}
                                        className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${
                                            transparent
                                                ? active
                                                    ? 'text-[#F26522]'
                                                    : 'text-white hover:text-[#F26522]'
                                                : active
                                                ? 'text-[#F26522] border-b-2 border-[#F26522]'
                                                : 'text-[#0B2847] hover:text-[#F26522]'
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        {item.children?.length > 0 && (
                                            <svg
                                                className="w-3.5 h-3.5 transition-transform group-hover:rotate-180"
                                                viewBox="0 0 20 20"
                                                fill="currentColor"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        )}
                                    </Link>

                                    {item.children?.length > 0 && (
                                        <div className="absolute left-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                                            <div className="bg-slate-200 rounded shadow-lg border border-slate-300 divide-y divide-[#F26522]/40">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.label}
                                                        href={child.href}
                                                        className="block px-4 py-2.5 text-xs font-medium tracking-wider uppercase text-slate-800 hover:bg-[#F26522] hover:text-white transition-colors"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle Menu"
                        className={`lg:hidden p-2 transition-colors cursor-pointer ${
                            transparent ? 'text-white' : 'text-[#0B2847]'
                        }`}
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="lg:hidden bg-white text-[#0B2847] rounded-xl shadow-xl border border-slate-100 p-3 mt-2 space-y-1 max-h-[calc(100vh-90px)] overflow-y-auto">
                        {navItems.map((item) => {
                            const isDropdownOpen = openMobileDropdown === item.label;
                            if (item.children?.length > 0) {
                                return (
                                    <div key={item.label}>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenMobileDropdown(isDropdownOpen ? null : item.label)
                                            }
                                            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${
                                                isActive(item.href)
                                                    ? 'text-[#F26522] bg-orange-50'
                                                    : 'text-[#0B2847] hover:bg-slate-50'
                                            }`}
                                        >
                                            <span>{item.label}</span>
                                            <ChevronDown
                                                className={`w-4 h-4 transition-transform ${
                                                    isDropdownOpen ? 'rotate-180 text-[#F26522]' : ''
                                                }`}
                                            />
                                        </button>
                                        {isDropdownOpen && (
                                            <div className="pl-5 pr-2 py-1 space-y-1">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.label}
                                                        href={child.href}
                                                        onClick={() => setMobileOpen(false)}
                                                        className="block px-3 py-1.5 rounded-md text-sm text-slate-600 hover:text-[#F26522] hover:bg-slate-50"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block px-3 py-2 rounded-md text-sm font-medium ${
                                        isActive(item.href)
                                            ? 'text-[#F26522] bg-orange-50'
                                            : 'text-[#0B2847] hover:bg-slate-50'
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                        <div className="pt-2 px-3">
                            <Link
                                href="/quote"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-center gap-2 w-full bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                            >
                                <span>Get a Quote</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
