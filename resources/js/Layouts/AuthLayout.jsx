import { Link } from '@inertiajs/react';

export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100 px-4 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-6">
                    <Link href="/" className="inline-block">
                        <img
                            src="/images/logo.png"
                            alt="Betelco"
                            className="h-12 w-auto mx-auto object-contain"
                        />
                    </Link>
                    {title && (
                        <h1 className="mt-4 text-2xl font-extrabold text-[#0B2847]">{title}</h1>
                    )}
                    {subtitle && (
                        <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
                    )}
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-slate-200/80 p-6 sm:p-8">
                    {children}
                </div>

                <p className="mt-6 text-center text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} Betelco Admin Panel. All rights reserved.
                </p>
            </div>
        </div>
    );
}
