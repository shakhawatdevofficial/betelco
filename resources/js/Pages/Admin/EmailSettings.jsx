import React, { useState } from 'react';
import { useForm, usePage } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import { Mail, Save, Eye, EyeOff } from 'lucide-react';

export default function EmailSettings({ setting }) {
    const { flash } = usePage().props;
    const status = flash?.status;
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        mail_mailer: setting?.mail_mailer || 'smtp',
        mail_scheme: setting?.mail_scheme || '',
        mail_host: setting?.mail_host || '',
        mail_port: setting?.mail_port || '',
        mail_username: setting?.mail_username || '',
        mail_password: setting?.mail_password || '',
        mail_encryption: setting?.mail_encryption || 'ssl',
        mail_from_address: setting?.mail_from_address || '',
        mail_from_name: setting?.mail_from_name || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/email-settings', { preserveScroll: true });
    };

    return (
        <AdminLayout title="Email Settings">
            <div className="max-w-4xl mx-auto space-y-6">
                <div>
                    <h2 className="text-xl font-bold text-[#0B2847]">Email Settings</h2>
                    <p className="text-sm text-slate-500">Configure SMTP and outgoing mail settings for the website.</p>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                        <Mail className="w-5 h-5 text-[#F26522]" />
                        <h3 className="text-sm font-bold text-[#0B2847]">SMTP Mail Configuration</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Mailer *</label>
                            <select
                                value={data.mail_mailer}
                                onChange={(e) => setData('mail_mailer', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                                required
                            >
                                <option value="smtp">smtp</option>
                                <option value="sendmail">sendmail</option>
                                <option value="log">log</option>
                            </select>
                            {errors.mail_mailer && <p className="text-xs text-red-600 mt-1">{errors.mail_mailer}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Scheme</label>
                            <input
                                type="text"
                                value={data.mail_scheme}
                                onChange={(e) => setData('mail_scheme', e.target.value)}
                                placeholder="null or smtps"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                            {errors.mail_scheme && <p className="text-xs text-red-600 mt-1">{errors.mail_scheme}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Host</label>
                            <input
                                type="text"
                                value={data.mail_host}
                                onChange={(e) => setData('mail_host', e.target.value)}
                                placeholder="mail.digigo.click"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                            {errors.mail_host && <p className="text-xs text-red-600 mt-1">{errors.mail_host}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Port</label>
                            <input
                                type="number"
                                value={data.mail_port}
                                onChange={(e) => setData('mail_port', e.target.value)}
                                placeholder="465"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                            {errors.mail_port && <p className="text-xs text-red-600 mt-1">{errors.mail_port}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Username</label>
                            <input
                                type="text"
                                value={data.mail_username}
                                onChange={(e) => setData('mail_username', e.target.value)}
                                placeholder="info@digigo.click"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                            {errors.mail_username && <p className="text-xs text-red-600 mt-1">{errors.mail_username}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.mail_password}
                                    onChange={(e) => setData('mail_password', e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-3 py-2 pr-10 rounded-lg border border-slate-300 text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {errors.mail_password && <p className="text-xs text-red-600 mt-1">{errors.mail_password}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail Encryption</label>
                            <select
                                value={data.mail_encryption}
                                onChange={(e) => setData('mail_encryption', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                            >
                                <option value="">None</option>
                                <option value="ssl">ssl</option>
                                <option value="tls">tls</option>
                            </select>
                            {errors.mail_encryption && <p className="text-xs text-red-600 mt-1">{errors.mail_encryption}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail From Address</label>
                            <input
                                type="email"
                                value={data.mail_from_address}
                                onChange={(e) => setData('mail_from_address', e.target.value)}
                                placeholder="info@digigo.click"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                            {errors.mail_from_address && <p className="text-xs text-red-600 mt-1">{errors.mail_from_address}</p>}
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Mail From Name</label>
                            <input
                                type="text"
                                value={data.mail_from_name}
                                onChange={(e) => setData('mail_from_name', e.target.value)}
                                placeholder="Betelco"
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                            {errors.mail_from_name && <p className="text-xs text-red-600 mt-1">{errors.mail_from_name}</p>}
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95316] text-white text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer disabled:opacity-50"
                        >
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Saving...' : 'Save Email Settings'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
