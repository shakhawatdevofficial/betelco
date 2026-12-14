import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function Preloader() {
    const { props } = usePage();
    const [visible, setVisible] = useState(true);
    const [fading, setFading] = useState(false);

    useEffect(() => {
        const hide = () => {
            setFading(true);
            setTimeout(() => setVisible(false), 350);
        };

        if (document.readyState === 'complete') {
            const timer = setTimeout(hide, 350);
            return () => clearTimeout(timer);
        }

        window.addEventListener('load', hide);
        const fallback = setTimeout(hide, 1500);

        return () => {
            window.removeEventListener('load', hide);
            clearTimeout(fallback);
        };
    }, []);

    if (!visible) return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center transition-opacity duration-350 ${
                fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
        >
            <img
                src={props?.siteSettings?.logo || '/images/logo.png'}
                alt="Betelco"
                className="h-14 sm:h-16 w-auto object-contain animate-pulse mb-4"
            />
            <div className="w-8 h-8 border-3 border-slate-200 border-t-[#F26522] rounded-full animate-spin" />
        </div>
    );
}
