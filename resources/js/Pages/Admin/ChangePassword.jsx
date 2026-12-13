import { Head, useForm } from '@inertiajs/react';
import { KeyRound } from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function ChangePassword({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/change-password', {
            onSuccess: () => reset(),
        });
    };

    return (
        <AdminLayout title="Change Password">
            <Head title="Change Password - Betelco Admin" />

            <div className="max-w-xl bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8">
                <h2 className="text-lg font-bold text-[#0B2847] mb-1">Change Password</h2>
                <p className="text-xs text-slate-500 mb-6">
                    Ensure your account is using a strong, secure password.
                </p>

                {status && (
                    <div className="mb-5 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-[#0B2847] mb-1.5">
                            Current Password
                        </label>
                        <input
                            type="password"
                            value={data.current_password}
                            onChange={(e) => setData('current_password', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                        />
                        {errors.current_password && (
                            <p className="mt-1 text-xs text-red-600">{errors.current_password}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#0B2847] mb-1.5">
                            New Password
                        </label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                        />
                        {errors.password && (
                            <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#0B2847] mb-1.5">
                            Confirm New Password
                        </label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                        />
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                        >
                            <KeyRound className="w-4 h-4" />
                            <span>{processing ? 'Updating...' : 'Update Password'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
