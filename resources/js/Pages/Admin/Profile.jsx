import { Head, useForm } from '@inertiajs/react';
import { Camera, Save, User as UserIcon } from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function Profile({ user, status }) {
    const [preview, setPreview] = useState(user?.image ? `/storage/${user.image}` : null);

    const { data, setData, post, processing, errors } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        image: null,
    });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/profile', {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout title="Profile">
            <Head title="Profile - Betelco Admin" />

            <div className="max-w-2xl bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8">
                <h2 className="text-lg font-bold text-[#0B2847] mb-1">Admin Profile</h2>
                <p className="text-xs text-slate-500 mb-6">
                    Update your account name, email address, and profile photo.
                </p>

                {status && (
                    <div className="mb-5 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-5">
                    {/* Avatar Upload */}
                    <div className="flex items-center gap-5">
                        <div className="relative w-20 h-20 rounded-full bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                            {preview ? (
                                <img src={preview} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <UserIcon className="w-8 h-8 text-slate-400" />
                            )}
                        </div>
                        <div>
                            <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-[#0B2847] text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-colors">
                                <Camera className="w-4 h-4 text-[#F26522]" />
                                <span>Upload Photo</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                            <p className="text-[11px] text-slate-400 mt-1.5">
                                JPG, PNG or WEBP. Max 2MB.
                            </p>
                            {errors.image && (
                                <p className="text-xs text-red-600 mt-1">{errors.image}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#0B2847] mb-1.5">
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                        />
                        {errors.name && (
                            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#0B2847] mb-1.5">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522] focus:ring-1 focus:ring-[#F26522]"
                            required
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                        )}
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                        >
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Saving...' : 'Save Changes'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
