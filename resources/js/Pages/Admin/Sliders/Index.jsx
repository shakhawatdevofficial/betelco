import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, Upload, CheckCircle2, XCircle } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

const emptyForm = {
    eyebrow: '',
    title: '',
    highlight: '',
    subtitle: '',
    description: '',
    image: null,
    primary_cta_text: 'Our Products',
    primary_cta_url: '/products',
    secondary_cta_text: 'Get a Quote',
    secondary_cta_url: '/quote',
    sort_order: 0,
    is_active: true,
};

export default function Index({ sliders = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [preview, setPreview] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm(emptyForm);

    const openCreate = () => {
        setEditing(null);
        reset();
        clearErrors();
        setPreview(null);
        setModalOpen(true);
    };

    const openEdit = (slider) => {
        setEditing(slider);
        clearErrors();
        setData({
            eyebrow: slider.eyebrow || '',
            title: slider.title || '',
            highlight: slider.highlight || '',
            subtitle: slider.subtitle || '',
            description: slider.description || '',
            image: null,
            primary_cta_text: slider.primary_cta_text || 'Our Products',
            primary_cta_url: slider.primary_cta_url || '/products',
            secondary_cta_text: slider.secondary_cta_text || 'Get a Quote',
            secondary_cta_url: slider.secondary_cta_url || '/quote',
            sort_order: slider.sort_order ?? 0,
            is_active: Boolean(slider.is_active),
        });
        setPreview(slider.image);
        setModalOpen(true);
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('image', file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const submit = (e) => {
        e.preventDefault();
        const url = editing ? `/admin/sliders/${editing.id}` : '/admin/sliders';
        post(url, {
            forceFormData: true,
            onSuccess: () => {
                setModalOpen(false);
                reset();
            },
        });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/sliders/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Hero Sliders">
            <Head title="Hero Sliders - Betelco Admin" />

            <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Banner Sliders</h2>
                        <p className="text-xs text-slate-500">
                            Manage homepage hero banner slides, text, buttons, and images.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add New Slide</span>
                    </button>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                {/* Table */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="px-5 py-3.5 font-semibold">Banner</th>
                                    <th className="px-5 py-3.5 font-semibold">Title</th>
                                    <th className="px-5 py-3.5 font-semibold">Order</th>
                                    <th className="px-5 py-3.5 font-semibold">Status</th>
                                    <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {sliders.map((slider) => (
                                    <tr key={slider.id} className="hover:bg-slate-50">
                                        <td className="px-5 py-3">
                                            <img
                                                src={slider.image}
                                                alt={slider.title}
                                                className="w-28 h-14 object-cover rounded-lg border border-slate-200"
                                            />
                                        </td>
                                        <td className="px-5 py-3">
                                            <p className="font-bold text-[#0B2847]">
                                                {slider.title} <span className="text-[#F26522]">{slider.highlight}</span>
                                            </p>
                                            <p className="text-xs text-slate-500">{slider.eyebrow}</p>
                                        </td>
                                        <td className="px-5 py-3 text-slate-600 font-medium">
                                            {slider.sort_order}
                                        </td>
                                        <td className="px-5 py-3">
                                            {slider.is_active ? (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                                                    <XCircle className="w-3.5 h-3.5" />
                                                    Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-5 py-3 text-right space-x-2">
                                            <button
                                                type="button"
                                                onClick={() => openEdit(slider)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#0B2847] text-xs font-semibold text-[#0B2847] cursor-pointer"
                                            >
                                                <Pencil className="w-3.5 h-3.5" />
                                                <span>Edit</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setDeleteTarget(slider)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-600 cursor-pointer"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                                <span>Delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {!sliders.length && (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                                            No sliders found. Click "Add New Slide" to create one.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
                            <h3 className="text-base font-bold text-[#0B2847]">
                                {editing ? 'Edit Slide' : 'Add New Slide'}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="text-slate-400 hover:text-slate-600 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={submit} className="p-6 space-y-4">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-xs font-bold uppercase text-[#0B2847] mb-1.5">
                                    Banner Image
                                </label>
                                {preview && (
                                    <img
                                        src={preview}
                                        alt="Preview"
                                        className="w-full h-40 object-cover rounded-lg border border-slate-200 mb-2"
                                    />
                                )}
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>{preview ? 'Change Image' : 'Upload Image'}</span>
                                    <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                                </label>
                                {errors.image && <p className="text-xs text-red-600 mt-1">{errors.image}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Eyebrow</label>
                                    <input
                                        type="text"
                                        value={data.eyebrow}
                                        onChange={(e) => setData('eyebrow', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Title *</label>
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                        required
                                    />
                                    {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                        Highlight (Orange Text)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.highlight}
                                        onChange={(e) => setData('highlight', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Subtitle</label>
                                    <input
                                        type="text"
                                        value={data.subtitle}
                                        onChange={(e) => setData('subtitle', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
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
                                />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Primary Button Text</label>
                                    <input
                                        type="text"
                                        value={data.primary_cta_text}
                                        onChange={(e) => setData('primary_cta_text', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Primary Button URL</label>
                                    <input
                                        type="text"
                                        value={data.primary_cta_url}
                                        onChange={(e) => setData('primary_cta_url', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Secondary Button Text</label>
                                    <input
                                        type="text"
                                        value={data.secondary_cta_text}
                                        onChange={(e) => setData('secondary_cta_text', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Secondary Button URL</label>
                                    <input
                                        type="text"
                                        value={data.secondary_cta_url}
                                        onChange={(e) => setData('secondary_cta_url', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Sort Order</label>
                                        <input
                                            type="number"
                                            value={data.sort_order}
                                            onChange={(e) => setData('sort_order', e.target.value)}
                                            className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                                        />
                                    </div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-[#0B2847] mt-5 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="rounded border-slate-300 text-[#F26522]"
                                        />
                                        <span>Active</span>
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-6 py-2.5 rounded-lg cursor-pointer"
                                >
                                    {processing ? 'Saving...' : editing ? 'Update Slide' : 'Create Slide'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Delete Slider"
                message={`Are you sure you want to delete "${deleteTarget?.title || ''}"? This action cannot be undone.`}
                confirmText="Delete"
                processing={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
