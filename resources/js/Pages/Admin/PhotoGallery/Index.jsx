import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, Upload, CheckCircle2, XCircle, FolderPlus } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

export default function Index({ photos = [], galleryCategories = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [catModalOpen, setCatModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [preview, setPreview] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        category: galleryCategories[0]?.name || 'Transformers',
        image: null,
        sort_order: 0,
        is_active: true,
    });

    const catForm = useForm({ name: '' });
    const [editingCat, setEditingCat] = useState(null);
    const [editCatName, setEditCatName] = useState('');

    const openCreate = () => {
        setEditing(null);
        reset();
        setData('category', galleryCategories[0]?.name || 'Transformers');
        setPreview(null);
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        setData({
            title: item.title || '',
            category: item.category || galleryCategories[0]?.name || 'Transformers',
            image: null,
            sort_order: item.sort_order ?? 0,
            is_active: Boolean(item.is_active),
        });
        setPreview(item.image);
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/photo-gallery/${editing.id}` : '/admin/photo-gallery', {
            forceFormData: true,
            onSuccess: () => {
                setModalOpen(false);
                reset();
            },
        });
    };

    const submitCategory = (e) => {
        e.preventDefault();
        catForm.post('/admin/photo-gallery/categories', {
            preserveScroll: true,
            onSuccess: () => catForm.reset(),
        });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        const url =
            deleteTarget.type === 'category'
                ? `/admin/photo-gallery/categories/${deleteTarget.item.id}`
                : `/admin/photo-gallery/${deleteTarget.item.id}`;

        router.delete(url, {
            preserveScroll: true,
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Photo Gallery">
            <Head title="Photo Gallery - Betelco Admin" />
            <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Photo Gallery</h2>
                        <p className="text-xs text-slate-500">Upload and manage gallery photos by category.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setCatModalOpen(true)}
                            className="inline-flex items-center gap-2 border border-[#0B2847] text-[#0B2847] hover:bg-[#0B2847] hover:text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                        >
                            <FolderPlus className="w-4 h-4" /> Manage Categories
                        </button>
                        <button
                            type="button"
                            onClick={openCreate}
                            className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                        >
                            <Plus className="w-4 h-4" /> Upload Photo
                        </button>
                    </div>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                            <tr>
                                <th className="px-5 py-3.5 font-semibold">Photo</th>
                                <th className="px-5 py-3.5 font-semibold">Title &amp; Category</th>
                                <th className="px-5 py-3.5 font-semibold">Order</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {photos.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3">
                                        <img src={item.image} alt={item.title} className="w-20 h-12 object-cover rounded-lg border border-slate-200" />
                                    </td>
                                    <td className="px-5 py-3">
                                        <p className="font-bold text-[#0B2847]">{item.title || 'Untitled'}</p>
                                        <p className="text-xs text-[#F26522]">{item.category}</p>
                                    </td>
                                    <td className="px-5 py-3 text-slate-600">{item.sort_order}</td>
                                    <td className="px-5 py-3">
                                        {item.is_active ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700"><CheckCircle2 className="w-3.5 h-3.5" /> Active</span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600"><XCircle className="w-3.5 h-3.5" /> Inactive</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3 text-right space-x-2">
                                        <button type="button" onClick={() => openEdit(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B2847] cursor-pointer"><Pencil className="w-3.5 h-3.5" /> Edit</button>
                                        <button type="button" onClick={() => setDeleteTarget({ type: 'photo', item })} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Upload / Edit Photo Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">{editing ? 'Edit Photo' : 'Upload Photo'}</h3>
                            <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={submit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1.5">Photo *</label>
                                {preview && <img src={preview} alt="Preview" className="w-full h-36 object-cover rounded-lg border border-slate-200 mb-2" />}
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>{preview ? 'Change Photo' : 'Choose Photo'}</span>
                                    <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files[0]; if (f) { setData('image', f); setPreview(URL.createObjectURL(f)); } }} className="hidden" />
                                </label>
                                {errors.image && <p className="text-xs text-red-600 mt-1">{errors.image}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Title (Optional)</label>
                                <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Category *</label>
                                <select value={data.category} onChange={(e) => setData('category', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white">
                                    {galleryCategories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Order</label>
                                        <input type="number" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className="w-20 px-3 py-1.5 rounded-lg border border-slate-300 text-sm" />
                                    </div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-[#0B2847] mt-5 cursor-pointer">
                                        <input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="rounded border-slate-300 text-[#F26522]" /> Active
                                    </label>
                                </div>
                                <button type="submit" disabled={processing} className="bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-bold px-6 py-2.5 rounded-lg cursor-pointer">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Manage Categories Modal */}
            {catModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">Manage Gallery Categories</h3>
                            <button type="button" onClick={() => setCatModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="p-6 space-y-5">
                            <form onSubmit={submitCategory} className="flex gap-2">
                                <input
                                    type="text"
                                    value={catForm.data.name}
                                    onChange={(e) => catForm.setData('name', e.target.value)}
                                    placeholder="New category name..."
                                    className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    required
                                />
                                <button
                                    type="submit"
                                    disabled={catForm.processing}
                                    className="bg-[#F26522] hover:bg-[#d95417] text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer"
                                >
                                    Add
                                </button>
                            </form>
                            {catForm.errors.name && <p className="text-xs text-red-600">{catForm.errors.name}</p>}

                            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-xl">
                                {galleryCategories.map((cat) => (
                                    <div key={cat.id} className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm">
                                        {editingCat?.id === cat.id ? (
                                            <div className="flex items-center gap-2 flex-1">
                                                <input
                                                    type="text"
                                                    value={editCatName}
                                                    onChange={(e) => setEditCatName(e.target.value)}
                                                    className="flex-1 px-2.5 py-1 rounded border border-slate-300 text-sm"
                                                    autoFocus
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        router.post(
                                                            `/admin/photo-gallery/categories/${cat.id}`,
                                                            { name: editCatName },
                                                            {
                                                                preserveScroll: true,
                                                                onSuccess: () => setEditingCat(null),
                                                            }
                                                        );
                                                    }}
                                                    className="bg-[#F26522] text-white text-xs font-bold px-3 py-1.5 rounded cursor-pointer"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setEditingCat(null)}
                                                    className="text-xs text-slate-500 hover:text-slate-700 cursor-pointer"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <span className="font-semibold text-[#0B2847]">{cat.name}</span>
                                                <div className="flex items-center gap-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setEditingCat(cat);
                                                            setEditCatName(cat.name);
                                                        }}
                                                        className="text-[#0B2847] hover:text-[#F26522] p-1 cursor-pointer"
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setDeleteTarget({ type: 'category', item: cat })}
                                                        className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title={deleteTarget?.type === 'category' ? 'Delete Category' : 'Delete Photo'}
                message={`Delete "${deleteTarget?.item?.title || deleteTarget?.item?.name || 'this item'}"?`}
                processing={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
