import { Head, Link, useForm } from '@inertiajs/react';
import { Lock, Mail, Eye, EyeOff, LogIn } from 'lucide-react';
import { useState } from 'react';
import AuthLayout from '../../Layouts/AuthLayout';

export default function Login({ status }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <AuthLayout
            title="Admin Sign In"
            subtitle="Sign in to manage Betelco website content"
        >
            <Head title="Admin Login - Betelco" />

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

                <div>
                    <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-sm font-semibold text-[#0B2847]">
                            Password
                        </label>
                        <Link
                            href="/admin/forgot-password"
                            className="text-xs font-semibold text-[#F26522] hover:underline"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    <div className="relative">
                        <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            placeholder="••••••••"
                            className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>
                    )}
                </div>

                <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={data.remember}
                        onChange={(e) => setData('remember', e.target.checked)}
                        className="rounded border-slate-300 text-[#F26522] focus:ring-[#F26522]"
                    />
                    <span>Remember me</span>
                </label>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold py-2.5 px-4 rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                    <LogIn className="w-4 h-4" />
                    <span>{processing ? 'Signing in...' : 'Sign In'}</span>
                </button>
            </form>
        </AuthLayout>
    );
}
