import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer>
            {/* Pre-Footer CTA Banner */}
            <div className="relative bg-[#0B2847] text-white overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-full lg:w-1/3 pointer-events-none">
                    <img
                        src="/images/cta.png"
                        alt="Transformer Substation"
                        className="w-full h-full object-cover opacity-30 lg:opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B2847]/30 via-[#0B2847]/85 to-[#0B2847]" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-xl sm:text-2xl font-bold">
                                Need a Custom Transformer Solution?
                            </h3>
                            <p className="text-sm text-slate-300 mt-1">
                                Talk to our experts and get a solution tailored to your project.
                            </p>
                        </div>

                        <Link
                            href="/quote"
                            className="inline-flex items-center gap-2 bg-white text-[#F26522] hover:bg-[#F26522] hover:text-white text-sm font-bold px-6 py-3 rounded-lg shadow-md transition-colors shrink-0"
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
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="bg-[#06182C] text-slate-300 pt-14 pb-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
                        {/* Brand */}
                        <div className="lg:col-span-4 space-y-4">
                            <Link href="/" className="inline-block bg-white rounded-lg px-3 py-1.5">
                                <img
                                    src="/images/logo.png"
                                    alt="Betelco"
                                    className="h-9 w-auto object-contain"
                                />
                            </Link>
                            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                                A trusted transformer manufacturer in Bangladesh, delivering reliable,
                                efficient and sustainable power solutions.
                            </p>
                            <div className="flex items-center gap-3 pt-1">
                                {[
                                    { label: 'Facebook', href: '#' },
                                    { label: 'LinkedIn', href: '#' },
                                    { label: 'YouTube', href: '#' },
                                    { label: 'Instagram', href: '#' },
                                ].map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#F26522] text-white flex items-center justify-center text-xs font-bold transition-colors"
                                    >
                                        {social.label[0]}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="lg:col-span-2">
                            <h4 className="text-sm font-bold text-white mb-4">Quick Links</h4>
                            <ul className="space-y-2 text-xs sm:text-sm">
                                {[
                                    { label: 'Home', href: '/' },
                                    { label: 'About Us', href: '/about' },
                                    { label: 'Products', href: '/products' },
                                    { label: 'Solutions', href: '/solutions' },
                                    { label: 'Projects', href: '/projects' },
                                    { label: 'News & Updates', href: '/news' },
                                    { label: 'Contact', href: '/contact' },
                                ].map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.href} className="hover:text-[#F26522] transition-colors">
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Our Products */}
                        <div className="lg:col-span-2">
                            <h4 className="text-sm font-bold text-white mb-4">Our Products</h4>
                            <ul className="space-y-2 text-xs sm:text-sm">
                                {[
                                    'Distribution Transformer',
                                    'Power Transformer',
                                    'Dry Type Transformer',
                                    'Special Purpose Transformer',
                                    'Package Substation',
                                ].map((name) => (
                                    <li key={name}>
                                        <Link href="/products" className="hover:text-[#F26522] transition-colors">
                                            {name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources */}
                        <div className="lg:col-span-2">
                            <h4 className="text-sm font-bold text-white mb-4">Resources</h4>
                            <ul className="space-y-2 text-xs sm:text-sm">
                                {[
                                    'Brochure & Catalogue',
                                    'Datasheets',
                                    'Certifications',
                                    'FAQ',
                                    'Support',
                                ].map((name) => (
                                    <li key={name}>
                                        <Link href="/resources" className="hover:text-[#F26522] transition-colors">
                                            {name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Us */}
                        <div className="lg:col-span-2">
                            <h4 className="text-sm font-bold text-white mb-4">Contact Us</h4>
                            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
                                <li>Dhaka, Bangladesh</li>
                                <li>
                                    <a href="tel:+8801712345678" className="hover:text-[#F26522] transition-colors">
                                        +880 1712 345 678
                                    </a>
                                </li>
                                <li>
                                    <a href="mailto:info@betelco.com" className="hover:text-[#F26522] transition-colors">
                                        info@betelco.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                        <p>&copy; {new Date().getFullYear()} Betelco. All Rights Reserved.</p>
                        <div className="flex items-center gap-4">
                            <Link href="/privacy-policy" className="hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                            <span>|</span>
                            <Link href="/terms" className="hover:text-white transition-colors">
                                Terms of Use
                            </Link>
                            <span>|</span>
                            <Link href="/sitemap" className="hover:text-white transition-colors">
                                Sitemap
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
