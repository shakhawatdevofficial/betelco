import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Save, Upload, Plus, Trash2, Factory, Users, Handshake, Award, ShieldCheck, Zap } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';

const iconMap = { Factory, Users, Handshake, Award, ShieldCheck, Zap };
const iconOptions = Object.keys(iconMap);

export default function Index({ about, status }) {
    const [mainPreview, setMainPreview] = useState(about?.main_image || null);
    const [secPreview, setSecPreview] = useState(about?.secondary_image || null);

    const { data, setData, post, processing, errors } = useForm({
        eyebrow: about?.eyebrow || 'ABOUT BETELCO',
        title: about?.title || '',
        description: about?.description || '',
        main_image: null,
        secondary_image: null,
        badge_value: about?.badge_value || '20+',
        badge_label: about?.badge_label || 'Years of Excellence',
        button_text: about?.button_text || 'Learn More',
        button_url: about?.button_url || '/about',
        stats: about?.stats || [
            { value: '500+', label: 'Transformers', sublabel: 'Manufactured', icon: 'Factory' },
            { value: '200+', label: 'Projects', sublabel: 'Completed', icon: 'Users' },
            { value: '100+', label: 'Satisfied', sublabel: 'Clients', icon: 'Handshake' },
            { value: '20+', label: 'Years of', sublabel: 'Experience', icon: 'Award' },
        ],
    });

    const updateStat = (idx, field, val) => {
        const updated = [...data.stats];
        updated[idx] = { ...updated[idx], [field]: val };
        setData('stats', updated);
    };

    const addStat = () => {
        setData('stats', [
            ...data.stats,
            { value: '10+', label: 'New', sublabel: 'Metric', icon: 'Factory' },
        ]);
    };

    const removeStat = (idx) => {
        if (data.stats.length <= 1) return;
        setData('stats', data.stats.filter((_, i) => i !== idx));
    };

    const submit = (e) => {
        e.preventDefault();
        post('/admin/about', {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout title="About Section">
            <Head title="About Section - Betelco Admin" />

            <div className="max-w-4xl space-y-6">
                <div>
                    <h2 className="text-lg font-bold text-[#0B2847]">About Section</h2>
                    <p className="text-xs text-slate-500">
                        Control the homepage About Betelco images, text, badge, and statistics.
                    </p>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 space-y-6">
                    {/* Images */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold uppercase text-[#0B2847] mb-2">
                                Main Image
                            </label>
                            {mainPreview && (
                                <img
                                    src={mainPreview}
                                    alt="Main"
                                    className="w-full h-40 object-cover rounded-lg border border-slate-200 mb-2"
                                />
                            )}
                            <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                <Upload className="w-4 h-4 text-[#F26522]" />
                                <span>Change Main Image</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            setData('main_image', file);
                                            setMainPreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="hidden"
                                />
                            </label>
                            {errors.main_image && <p className="text-xs text-red-600 mt-1">{errors.main_image}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-[#0B2847] mb-2">
                                Secondary Overlapping Image
                            </label>
                            {secPreview && (
                                <img
                                    src={secPreview}
                                    alt="Secondary"
                                    className="w-full h-40 object-cover rounded-lg border border-slate-200 mb-2"
                                />
                            )}
                            <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                <Upload className="w-4 h-4 text-[#F26522]" />
                                <span>Change Secondary Image</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            setData('secondary_image', file);
                                            setSecPreview(URL.createObjectURL(file));
                                        }
                                    }}
                                    className="hidden"
                                />
                            </label>
                            {errors.secondary_image && (
                                <p className="text-xs text-red-600 mt-1">{errors.secondary_image}</p>
                            )}
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Eyebrow</label>
                            <input
                                type="text"
                                value={data.eyebrow}
                                onChange={(e) => setData('eyebrow', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Heading Title</label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Description</label>
                        <textarea
                            rows={3}
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            required
                        />
                    </div>

                    {/* Badge & Button */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Badge Value</label>
                            <input
                                type="text"
                                value={data.badge_value}
                                onChange={(e) => setData('badge_value', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Badge Label</label>
                            <input
                                type="text"
                                value={data.badge_label}
                                onChange={(e) => setData('badge_label', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Button Text</label>
                            <input
                                type="text"
                                value={data.button_text}
                                onChange={(e) => setData('button_text', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-[#0B2847] mb-1">Button URL</label>
                            <input
                                type="text"
                                value={data.button_url}
                                onChange={(e) => setData('button_url', e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                required
                            />
                        </div>
                    </div>

                    {/* Statistics Table */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <label className="block text-xs font-bold uppercase text-[#0B2847]">
                                Statistics ({data.stats.length} Items)
                            </label>
                            <button
                                type="button"
                                onClick={addStat}
                                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-[#F26522] text-[#0B2847] hover:text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add Statistic</span>
                            </button>
                        </div>

                        <div className="overflow-x-auto border border-slate-200 rounded-xl">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                                    <tr>
                                        <th className="px-4 py-2.5 font-semibold">Icon Preview &amp; Select</th>
                                        <th className="px-4 py-2.5 font-semibold">Value</th>
                                        <th className="px-4 py-2.5 font-semibold">Label</th>
                                        <th className="px-4 py-2.5 font-semibold">Sublabel</th>
                                        <th className="px-4 py-2.5 font-semibold text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {data.stats.map((stat, idx) => {
                                        const PreviewIcon = iconMap[stat.icon] || Factory;
                                        return (
                                            <tr key={idx} className="hover:bg-slate-50/60">
                                                <td className="px-4 py-2.5">
                                                    <div className="flex items-center gap-2.5">
                                                        <span className="w-9 h-9 rounded-lg bg-orange-50 text-[#F26522] flex items-center justify-center shrink-0">
                                                            <PreviewIcon className="w-5 h-5" />
                                                        </span>
                                                        <select
                                                            value={stat.icon}
                                                            onChange={(e) => updateStat(idx, 'icon', e.target.value)}
                                                            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
                                                        >
                                                            {iconOptions.map((ic) => (
                                                                <option key={ic} value={ic}>
                                                                    {ic}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-2.5">
                                                    <input
                                                        type="text"
                                                        value={stat.value}
                                                        onChange={(e) => updateStat(idx, 'value', e.target.value)}
                                                        className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm"
                                                        required
                                                    />
                                                </td>
                                                <td className="px-4 py-2.5">
                                                    <input
                                                        type="text"
                                                        value={stat.label}
                                                        onChange={(e) => updateStat(idx, 'label', e.target.value)}
                                                        className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm"
                                                        required
                                                    />
                                                </td>
                                                <td className="px-4 py-2.5">
                                                    <input
                                                        type="text"
                                                        value={stat.sublabel}
                                                        onChange={(e) => updateStat(idx, 'sublabel', e.target.value)}
                                                        className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm"
                                                        required
                                                    />
                                                </td>
                                                <td className="px-4 py-2.5 text-right">
                                                    <button
                                                        type="button"
                                                        onClick={() => removeStat(idx)}
                                                        disabled={data.stats.length <= 1}
                                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-40 cursor-pointer"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-6 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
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
