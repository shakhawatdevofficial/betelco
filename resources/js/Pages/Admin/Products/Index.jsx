import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, Upload, CheckCircle2, XCircle } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';
import Pagination from '../../../Components/Common/Pagination';
import RichTextEditor from '../../../Components/Admin/RichTextEditor';
import SeoFields from '../../../Components/Admin/SeoFields';

export default function Index({ products = [], categories = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [preview, setPreview] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        product_category_id: categories[0]?.id || '',
        name: '',
        short_description: '',
        image: null,
        sort_order: 0,
        is_active: true,
        meta_title: '',
        meta_keywords: '',
        meta_description: '',
    });

    const openCreate = () => {
        setEditing(null);
        reset();
        setData('product_category_id', categories[0]?.id || '');
        clearErrors();
        setPreview(null);
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        clearErrors();
        setData({
            product_category_id: item.product_category_id || categories[0]?.id || '',
            name: item.name || '',
            short_description: item.short_description || '',
            image: null,
            sort_order: item.sort_order ?? 0,
            is_active: Boolean(item.is_active),
            meta_title: item.meta_title || '',
            meta_keywords: item.meta_keywords || '',
            meta_description: item.meta_description || '',
        });
        setPreview(item.image);
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/products/${editing.id}` : '/admin/products', {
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
        router.delete(`/admin/products/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Products">
            <Head title="Products - Betelco Admin" />
            <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Products</h2>
                        <p className="text-xs text-slate-500">Manage transformer products shown on the homepage.</p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Product</span>
                    </button>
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
                                <th className="px-5 py-3.5 font-semibold">Image</th>
                                <th className="px-5 py-3.5 font-semibold">Name</th>
                                <th className="px-5 py-3.5 font-semibold">Category</th>
                                <th className="px-5 py-3.5 font-semibold">Order</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {(products.data || products).map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3">
                                        <img src={item.image} alt={item.name} className="w-20 h-12 object-cover rounded-lg border border-slate-200" />
                                    </td>
                                    <td className="px-5 py-3">
                                        <p className="font-bold text-[#0B2847]">{item.name}</p>
                                    </td>
                                    <td className="px-5 py-3">
                                        {item.category ? (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-50 text-[#F26522] border border-orange-200/60">
                                                {item.category.name}
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
                                                Uncategorized
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3 text-slate-600">{item.sort_order}</td>
                                    <td className="px-5 py-3">
                                        {item.is_active ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                                                <CheckCircle2 className="w-3.5 h-3.5" /> Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                                                <XCircle className="w-3.5 h-3.5" /> Inactive
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3 text-right space-x-2">
                                        <button type="button" onClick={() => openEdit(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B2847] cursor-pointer">
                                            <Pencil className="w-3.5 h-3.5" /> Edit
                                        </button>
                                        <button type="button" onClick={() => setDeleteTarget(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 cursor-pointer">
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <Pagination links={products.links} />
                </div>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">{editing ? 'Edit Product' : 'Add Product'}</h3>
                            <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={submit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1.5">Product Image</label>
                                {preview && <img src={preview} alt="Preview" className="w-full h-36 object-cover rounded-lg border border-slate-200 mb-2" />}
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>{preview ? 'Change Image' : 'Upload Image'}</span>
                                    <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files[0]; if (f) { setData('image', f); setPreview(URL.createObjectURL(f)); } }} className="hidden" />
                                </label>
                                {errors.image && <p className="text-xs text-red-600 mt-1">{errors.image}</p>}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Category *</label>
                                    <select
                                        value={data.product_category_id}
                                        onChange={(e) => setData('product_category_id', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>
                                                {cat.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.product_category_id && (
                                        <p className="text-xs text-red-600 mt-1">{errors.product_category_id}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Product Name *</label>
                                    <input type="text" value={data.name} onChange={(e) => setData('name', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1.5">Description</label>
                                <RichTextEditor
                                    value={data.short_description}
                                    onChange={(html) => setData('short_description', html)}
                                />
                            </div>
                            <SeoFields data={data} setData={setData} />
                            <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Sort Order</label>
                                        <input type="number" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 text-sm" />
                                    </div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-[#0B2847] mt-5 cursor-pointer">
                                        <input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="rounded border-slate-300 text-[#F26522]" />
                                        <span>Active</span>
                                    </label>
                                </div>
                                <button type="submit" disabled={processing} className="bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-bold px-6 py-2.5 rounded-lg cursor-pointer">
                                    {processing ? 'Saving...' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal open={Boolean(deleteTarget)} title="Delete Product" message={`Delete "${deleteTarget?.name || ''}"?`} processing={deleting} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />
        </AdminLayout>
    );
}
