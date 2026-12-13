import { Head, Link } from '@inertiajs/react';
import { FileQuestion, ServerCrash, Clock, ShieldAlert, Home, ArrowLeft } from 'lucide-react';

const errorDetails = {
    404: {
        title: 'Page Not Found',
        description: 'Sorry, the page you are looking for could not be found or has been moved.',
        icon: FileQuestion,
    },
    403: {
        title: 'Access Forbidden',
        description: 'Sorry, you do not have permission to access this page.',
        icon: ShieldAlert,
    },
    429: {
        title: 'Too Many Requests',
        description: 'You have sent too many requests in a short time. Please wait a moment and try again.',
        icon: Clock,
    },
    500: {
        title: 'Internal Server Error',
        description: 'Whoops, something went wrong on our servers. We are working to fix it.',
        icon: ServerCrash,
    },
    503: {
        title: 'Service Unavailable',
        description: 'Sorry, we are doing some maintenance. Please check back soon.',
        icon: ServerCrash,
    },
};

export default function Error({ status }) {
    const info = errorDetails[status] || {
        title: 'Unexpected Error',
        description: 'An unexpected error occurred. Please try again later.',
        icon: ServerCrash,
    };
    const Icon = info.icon;

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
            <Head title={`${status} - ${info.title}`} />

            <Link href="/" className="mb-8">
                <img src="/images/logo.png" alt="Betelco" className="h-11 w-auto object-contain mx-auto" />
            </Link>

            <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 max-w-lg w-full p-8 sm:p-10">
                <div className="w-16 h-16 rounded-2xl bg-orange-50 text-[#F26522] flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-8 h-8" strokeWidth={1.8} />
                </div>

                <p className="text-5xl sm:text-6xl font-extrabold text-[#0B2847] tracking-tight">
                    {status}
                </p>
                <h1 className="mt-2 text-xl sm:text-2xl font-bold text-[#0B2847]">
                    {info.title}
                </h1>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {info.description}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm font-semibold text-[#0B2847] transition-colors cursor-pointer"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Go Back</span>
                    </button>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold shadow-xs transition-colors"
                    >
                        <Home className="w-4 h-4" />
                        <span>Go to Homepage</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
