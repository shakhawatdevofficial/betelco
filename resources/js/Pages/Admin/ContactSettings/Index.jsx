import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ contact, status }) {
    const { data, setData, post, processing, errors } = useForm({
        office_title: contact?.office_title || 'Head Office',
        address: contact?.address || '',
        office_hours: contact?.office_hours || '',
        email: contact?.email || '',
        phone: contact?.phone || '',
        whatsapp_url: contact?.whatsapp_url || '',
        facebook_url: contact?.facebook_url || '',
        instagram_url: contact?.instagram_url || '',
        youtube_url: contact?.youtube_url || '',
        linkedin_url: contact?.linkedin_url || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/contact-settings');
    };

    return (
        <AdminLayout title="Contact Info">
            <Head title="Contact Info - Betelco Admin" />

            <div className="max-w-3xl space-y-6">
                <div>
                    <h2 className="text-lg font-bold text-[#0B2847]">Contact Information &amp; Social Links</h2>
                    <p className="text-xs text-slate-500">
                        Manage head office address, phone, email, office hours, and social media URLs.
                    </p>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Office Title *</label>
                            <input type="text" value={data.office_title} onChange={(e) => setData('office_title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Office Hours *</label>
                            <input type="text" value={data.office_hours} onChange={(e) => setData('office_hours', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Address *</label>
                        <textarea rows={3} value={data.address} onChange={(e) => setData('address', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Email *</label>
                            <input type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Phone / Customer Service *</label>
                            <input type="text" value={data.phone} onChange={(e) => setData('phone', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">WhatsApp URL</label>
                            <input type="text" value={data.whatsapp_url} onChange={(e) => setData('whatsapp_url', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Facebook URL</label>
                            <input type="text" value={data.facebook_url} onChange={(e) => setData('facebook_url', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">LinkedIn URL</label>
                            <input type="text" value={data.linkedin_url} onChange={(e) => setData('linkedin_url', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">YouTube URL</label>
                            <input type="text" value={data.youtube_url} onChange={(e) => setData('youtube_url', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button type="submit" disabled={processing} className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-bold px-6 py-2.5 rounded-lg cursor-pointer">
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Saving...' : 'Save Changes'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
