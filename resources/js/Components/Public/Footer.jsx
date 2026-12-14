import { Link, usePage } from '@inertiajs/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
    const { props } = usePage();
    const contact = props?.contact;
    const socials = props?.socialLinks || [];

    return (
        <footer className="bg-[#06182C] text-slate-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
                    {/* Brand */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link href="/" className="inline-block bg-white rounded-lg px-3 py-1.5">
                            <img src={props?.siteSettings?.logo || '/images/logo.png'} alt="Betelco" className="h-9 w-auto object-contain" />
                        </Link>
                        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
                            Bengal Telecommunication &amp; Electric Corp. (Pvt.) Ltd. — delivering reliable,
                            energy-efficient electrical power products and services since 1991.
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                            {socials.map((s) => (
                                <a
                                    key={s.id ?? s.icon}
                                    href={s.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    title={s.name}
                                    className="w-8 h-8 rounded bg-[#F26522] hover:bg-[#d95417] text-white text-sm flex items-center justify-center transition-colors"
                                >
                                    <i className={s.icon} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-sm font-bold text-white mb-4">Useful Links</h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            {[
                                { label: 'Home', href: '/' },
                                { label: 'About Us', href: '/about' },
                                { label: 'Products', href: '/products' },
                                { label: 'Photo Gallery', href: '/photo-gallery' },
                                { label: 'Careers', href: '/careers' },
                                { label: 'Contact Us', href: '/contact' },
                            ].map((item) => (
                                <li key={item.label}>
                                    <Link href={item.href} className="hover:text-[#F26522] transition-colors">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div className="lg:col-span-3">
                        <h4 className="text-sm font-bold text-white mb-4">Products &amp; Solutions</h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            {[
                                'Transformers',
                                'Switchgear',
                                'Diesel / Gas Generators',
                                'Busduct System',
                                'Solar Energy Solutions',
                            ].map((item) => (
                                <li key={item}>
                                    <Link href="/products" className="hover:text-[#F26522] transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div className="lg:col-span-3">
                        <h4 className="text-sm font-bold text-white mb-4">Contact Us</h4>
                        <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="w-4 h-4 text-[#F26522] shrink-0 mt-0.5" />
                                <span className="whitespace-pre-line">
                                    {contact?.address ||
                                        'Mahtab Center (11th Flr), 177 Shaheed Sayed Nazrul Islam Sarani, Bijoynagar, Dhaka 1000'}
                                </span>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Phone className="w-4 h-4 text-[#F26522] shrink-0" />
                                <a
                                    href={`tel:${(contact?.phone || '+88 01742443344').replace(/\s+/g, '')}`}
                                    className="hover:text-[#F26522] transition-colors"
                                >
                                    {contact?.phone || '+88 01742443344'}
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Mail className="w-4 h-4 text-[#F26522] shrink-0" />
                                <a
                                    href={`mailto:${contact?.email || 'info@betelcobd.com'}`}
                                    className="hover:text-[#F26522] transition-colors"
                                >
                                    {contact?.email || 'info@betelcobd.com'}
                                </a>
                            </li>
                            <li className="flex items-center gap-2.5">
                                <Clock className="w-4 h-4 text-[#F26522] shrink-0" />
                                <span>{contact?.office_hours || 'Office Hours: 10AM – 6PM Sat-Thu'}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                    <p>
                        Copyright &copy; {new Date().getFullYear()} Bengal Telecommunication &amp; Electric Corp. (Pvt.) Ltd. All Rights Reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="/page/privacy-policy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <span>|</span>
                        <Link href="/page/quality-policy" className="hover:text-white transition-colors">
                            Quality Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
