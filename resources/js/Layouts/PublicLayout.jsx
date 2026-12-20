import { usePage } from '@inertiajs/react';
import { Phone } from 'lucide-react';
import Navbar from '../Components/Public/Navbar';
import Footer from '../Components/Public/Footer';
import Preloader from '../Components/Common/Preloader';

export default function PublicLayout({ children, transparentHeader = false }) {
    const { contact } = usePage().props;
    const phone = contact?.phone || '+88 01742443344';

    return (
        <div className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden">
            <Preloader />
            <Navbar transparent={transparentHeader} />
            <a
                href={`tel:${phone.replace(/\s+/g, '')}`}
                className="hidden sm:inline-flex items-center gap-2 fixed top-24 right-0 z-40 bg-[#F26522]/90 hover:bg-[#F26522] text-white text-xs font-semibold px-5 py-2 shadow-md transition-colors"
            >
                <Phone className="w-3.5 h-3.5" />
                <span>{phone}</span>
            </a>
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
