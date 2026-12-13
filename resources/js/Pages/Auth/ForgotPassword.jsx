import { Head, Link, useForm } from '@inertiajs/react';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import AuthLayout from '../../Layouts/AuthLayout';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/forgot-password');
    };

    return (
        <AuthLayout
            title="Forgot Password"
            subtitle="Enter your admin email to receive a password reset link"
        >
            <Head title="Forgot Password - Betelco" />

            {status && (
                <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <label className="block text-sm font-semibold text-[#0B2847] mb-1.5">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="admin@betelco.com"
                            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                            autoFocus
                        />
                    </div>
                    {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                    <Send className="w-4 h-4" />
                    <span>{processing ? 'Sending...' : 'Send Reset Link'}</span>
                </button>

                <div className="text-center pt-1">
                    <Link
                        href="/admin/login"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2847] hover:text-[#F26522]"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Login</span>
                    </Link>
                </div>
            </form>
        </AuthLayout>
    );
}
