import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Save, Upload } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ settings, status }) {
    const [logoPreview, setLogoPreview] = useState(settings?.logo || '/images/logo.png');
    const [faviconPreview, setFaviconPreview] = useState(settings?.favicon || '/images/favicon.png');

    const { data, setData, post, processing, errors } = useForm({
        site_title: settings?.site_title || 'Betelco',
        logo: null,
        favicon: null,
        brochure_pdf: null,
        meta_title: settings?.meta_title || '',
        meta_description: settings?.meta_description || '',
        meta_keywords: settings?.meta_keywords || '',
        custom_css: settings?.custom_css || '',
        custom_script: settings?.custom_script || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/admin/settings', { forceFormData: true });
    };

    return (
        <AdminLayout title="Site Settings">
            <Head title="Site Settings - Betelco Admin" />

            <div className="max-w-4xl space-y-6">
                <div>
                    <h2 className="text-lg font-bold text-[#0B2847]">Site Settings &amp; SEO</h2>
                    <p className="text-xs text-slate-500">
                        Manage website title, logo, favicon, SEO meta tags, custom CSS, and custom scripts.
                    </p>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-6">
                    {/* General */}
                    <div>
                        <label className="block text-xs font-bold uppercase text-[#0B2847] mb-1.5">
                            Website Title *
                        </label>
                        <input
                            type="text"
                            value={data.site_title}
                            onChange={(e) => setData('site_title', e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                            required
                        />
                        {errors.site_title && <p className="text-xs text-red-600 mt-1">{errors.site_title}</p>}
                    </div>

                    {/* Logo & Favicon */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold uppercase text-[#0B2847] mb-2">
                                Website Logo
                            </label>
                            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 inline-block mb-2">
                                <img src={logoPreview} alt="Logo" className="h-12 w-auto object-contain" />
                            </div>
                            <div>
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>Change Logo</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const f = e.target.files[0];
                                            if (f) {
                                                setData('logo', f);
                                                setLogoPreview(URL.createObjectURL(f));
                                            }
                                        }}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                            {errors.logo && <p className="text-xs text-red-600 mt-1">{errors.logo}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-[#0B2847] mb-2">
                                Favicon
                            </label>
                            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 inline-block mb-2">
                                <img src={faviconPreview} alt="Favicon" className="h-12 w-12 object-contain" />
                            </div>
                            <div>
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>Change Favicon</span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const f = e.target.files[0];
                                            if (f) {
                                                setData('favicon', f);
                                                setFaviconPreview(URL.createObjectURL(f));
                                            }
                                        }}
                                        className="hidden"
                                    />
                                </label>
                            </div>
                            {errors.favicon && <p className="text-xs text-red-600 mt-1">{errors.favicon}</p>}
                        </div>

                        <div className="sm:col-span-2 pt-2 border-t border-slate-100">
                            <label className="block text-xs font-bold uppercase text-[#0B2847] mb-2">
                                Company Brochure (PDF)
                            </label>
                            <div className="flex flex-wrap items-center gap-3">
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>{data.brochure_pdf ? data.brochure_pdf.name : 'Upload Brochure PDF'}</span>
                                    <input
                                        type="file"
                                        accept="application/pdf"
                                        onChange={(e) => {
                                            const f = e.target.files[0];
                                            if (f) setData('brochure_pdf', f);
                                        }}
                                        className="hidden"
                                    />
                                </label>
                                {settings?.brochure_pdf && (
                                    <a
                                        href={settings.brochure_pdf}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-xs font-semibold text-[#F26522] hover:underline"
                                    >
                                        View Current Brochure PDF
                                    </a>
                                )}
                            </div>
                            {errors.brochure_pdf && <p className="text-xs text-red-600 mt-1">{errors.brochure_pdf}</p>}
                        </div>
                    </div>

                    {/* SEO / Meta */}
                    <div className="border-t border-slate-100 pt-5 space-y-4">
                        <h3 className="text-sm font-bold text-[#0B2847]">SEO &amp; Meta Settings</h3>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Meta Title</label>
                            <input
                                type="text"
                                value={data.meta_title}
                                onChange={(e) => setData('meta_title', e.target.value)}
                                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Meta Description</label>
                            <textarea
                                rows={3}
                                value={data.meta_description}
                                onChange={(e) => setData('meta_description', e.target.value)}
                                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Meta Keywords</label>
                            <input
                                type="text"
                                value={data.meta_keywords}
                                onChange={(e) => setData('meta_keywords', e.target.value)}
                                placeholder="keyword1, keyword2, ..."
                                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                        </div>
                    </div>

                    {/* Custom CSS & Script */}
                    <div className="border-t border-slate-100 pt-5 space-y-4">
                        <h3 className="text-sm font-bold text-[#0B2847]">Custom CSS &amp; Scripts</h3>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Custom CSS</label>
                            <textarea
                                rows={4}
                                value={data.custom_css}
                                onChange={(e) => setData('custom_css', e.target.value)}
                                placeholder="/* Custom CSS rules */"
                                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                Custom Script (e.g. Google Analytics, Chat Widget)
                            </label>
                            <textarea
                                rows={4}
                                value={data.custom_script}
                                onChange={(e) => setData('custom_script', e.target.value)}
                                placeholder="<script>...</script>"
                                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-mono"
                            />
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-6 py-2.5 rounded-lg cursor-pointer"
                        >
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Saving...' : 'Save Settings'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
