import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Save, Upload } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ founder, status }) {
    const [preview, setPreview] = useState(founder?.image || null);

    const { data, setData, post, processing, errors } = useForm({
        title_highlight: founder?.title_highlight || "Founder's",
        title: founder?.title || 'Message',
        message: founder?.message || '',
        image: null,
        video_url: founder?.video_url || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/founder-message', { forceFormData: true });
    };

    return (
        <AdminLayout title="Founder's Message">
            <Head title="Founder's Message - Betelco Admin" />
            <div className="max-w-3xl space-y-6">
                <div>
                    <h2 className="text-lg font-bold text-[#0B2847]">Founder&apos;s Message</h2>
                    <p className="text-xs text-slate-500">Manage the founder&apos;s message text, photo, and optional video URL.</p>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-5">
                    <div>
                        <label className="block text-xs font-bold uppercase text-[#0B2847] mb-2">Founder Photo / Video Thumbnail</label>
                        {preview && <img src={preview} alt="Founder" className="w-64 h-40 object-cover rounded-lg border border-slate-200 mb-2" />}
                        <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                            <Upload className="w-4 h-4 text-[#F26522]" />
                            <span>Change Photo</span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const f = e.target.files[0];
                                    if (f) {
                                        setData('image', f);
                                        setPreview(URL.createObjectURL(f));
                                    }
                                }}
                                className="hidden"
                            />
                        </label>
                        {errors.image && <p className="text-xs text-red-600 mt-1">{errors.image}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Title Highlight (Orange) *</label>
                            <input type="text" value={data.title_highlight} onChange={(e) => setData('title_highlight', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Title *</label>
                            <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Message *</label>
                        <textarea rows={5} value={data.message} onChange={(e) => setData('message', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-[#0B2847] mb-1">YouTube Embed URL (Optional)</label>
                        <input type="text" value={data.video_url} onChange={(e) => setData('video_url', e.target.value)} placeholder="https://www.youtube.com/embed/..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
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
