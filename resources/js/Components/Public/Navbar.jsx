import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { ChevronDown, Search, Menu, X, ArrowRight } from 'lucide-react';

const navItems = [
    { label: 'Home', href: '/' },
    {
        label: 'About',
        href: '/about',
        children: [
            { label: 'Company Overview', href: '/about' },
            { label: 'Manufacturing Process', href: '/about#process' },
            { label: 'Certifications', href: '/about#certifications' },
        ],
    },
    {
        label: 'Products',
        href: '/products',
        children: [
            { label: 'Distribution Transformer', href: '/products/distribution-transformer' },
            { label: 'Power Transformer', href: '/products/power-transformer' },
            { label: 'Dry Type Transformer', href: '/products/dry-type-transformer' },
            { label: 'Special Purpose Transformer', href: '/products/special-purpose-transformer' },
            { label: 'Package Substation', href: '/products/package-substation' },
        ],
    },
    {
        label: 'Solutions',
        href: '/solutions',
        children: [
            { label: 'Power & Utility', href: '/solutions/power-utility' },
            { label: 'Industrial', href: '/solutions/industrial' },
            { label: 'Commercial', href: '/solutions/commercial' },
            { label: 'Renewable Energy', href: '/solutions/renewable-energy' },
            { label: 'Infrastructure', href: '/solutions/infrastructure' },
        ],
    },
    { label: 'Projects', href: '/projects' },
    {
        label: 'Resources',
        href: '/resources',
        children: [
            { label: 'Company Profile (PDF)', href: '/resources#profile' },
            { label: 'Product Catalogue (PDF)', href: '/resources#catalogue' },
            { label: 'Technical Datasheet (PDF)', href: '/resources#datasheet' },
        ],
    },
    { label: 'News', href: '/news' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const { url } = usePage();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(null);

    const isActive = (href) => {
        if (href === '/') return url === '/';
        return url.startsWith(href);
    };

    return (
        <nav className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center shrink-0">
                        <img
                            src="/images/logo.png"
                            alt="Betelco - Transformer Manufacturer"
                            className="h-11 sm:h-12 w-auto object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-6">
                        {navItems.map((item) => {
                            const active = isActive(item.href);
                            return (
                                <div key={item.label} className="relative group">
                                    <Link
                                        href={item.href}
                                        className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors border-b-2 ${
                                            active
                                                ? 'text-[#F26522] border-[#F26522]'
                                                : 'text-[#0B2847] border-transparent hover:text-[#F26522]'
                                        }`}
                                    >
                                        <span>{item.label}</span>
                                        {item.children && (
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

                                    {item.children && (
                                        <div className="absolute left-0 top-full pt-1 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50">
                                            <div className="bg-white rounded-md shadow-lg border border-slate-100 py-1.5">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.label}
                                                        href={child.href}
                                                        className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#F26522] transition-colors"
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

                    {/* Right: CTA + Search + Mobile Toggle */}
                    <div className="flex items-center gap-3">
                        <Link
                            href="/quote"
                            className="hidden sm:inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition-colors"
                        >
                            <span>Get a Quote</span>
                            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                <path
                                    fillRule="evenodd"
                                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setSearchOpen(!searchOpen)}
                            aria-label="Search"
                            className="p-2 text-[#0B2847] hover:text-[#F26522] transition-colors cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
                                />
                            </svg>
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle Menu"
                            className="lg:hidden p-2 text-[#0B2847] hover:text-[#F26522] transition-colors cursor-pointer"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                {mobileOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                {searchOpen && (
                    <div className="pb-4 pt-1 border-t border-slate-100">
                        <form action="/search" method="GET" className="flex gap-2">
                            <input
                                type="text"
                                name="q"
                                placeholder="Search transformers, solutions, projects..."
                                className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-[#F26522]"
                            />
                            <button
                                type="submit"
                                className="bg-[#0B2847] hover:bg-[#133a63] text-white text-sm font-medium px-4 py-2 rounded-md transition-colors cursor-pointer"
                            >
                                Search
                            </button>
                        </form>
                    </div>
                )}

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="lg:hidden border-t border-slate-100 py-3 space-y-1">
                        {navItems.map((item) => {
                            const isDropdownOpen = openMobileDropdown === item.label;
                            if (item.children) {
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
