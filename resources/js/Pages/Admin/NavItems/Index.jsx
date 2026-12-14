import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, CheckCircle2, XCircle } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

export default function Index({ navItems = [], parents = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        label: '',
        href: '/',
        parent_id: '',
        sort_order: 0,
        is_active: true,
    });

    const openCreate = () => {
        setEditing(null);
        reset();
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        setData({
            label: item.label || '',
            href: item.href || '/',
            parent_id: item.parent_id || '',
            sort_order: item.sort_order ?? 0,
            is_active: Boolean(item.is_active),
        });
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/nav-items/${editing.id}` : '/admin/nav-items', {
            onSuccess: () => {
                setModalOpen(false);
                reset();
            },
        });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/nav-items/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Navbar Menu">
            <Head title="Navbar Menu - Betelco Admin" />
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Navbar Menu Items</h2>
                        <p className="text-xs text-slate-500">Manage top-level links and dropdown sub-items.</p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                    >
                        <Plus className="w-4 h-4" /> Add Menu Item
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
                                <th className="px-5 py-3.5 font-semibold">Label</th>
                                <th className="px-5 py-3.5 font-semibold">Parent</th>
                                <th className="px-5 py-3.5 font-semibold">URL</th>
                                <th className="px-5 py-3.5 font-semibold">Order</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {navItems.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3 font-bold text-[#0B2847]">
                                        {item.parent ? `↳ ${item.label}` : item.label}
                                    </td>
                                    <td className="px-5 py-3 text-slate-500 text-xs">
                                        {item.parent ? item.parent.label : 'Top Level'}
                                    </td>
                                    <td className="px-5 py-3 text-slate-500 font-mono text-xs">{item.href}</td>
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
                                        <button
                                            type="button"
                                            onClick={() => openEdit(item)}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B2847] cursor-pointer"
                                        >
                                            <Pencil className="w-3.5 h-3.5" /> Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setDeleteTarget(item)}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">
                                {editing ? 'Edit Menu Item' : 'Add Menu Item'}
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
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Label *</label>
                                <input
                                    type="text"
                                    value={data.label}
                                    onChange={(e) => setData('label', e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">URL *</label>
                                <input
                                    type="text"
                                    value={data.href}
                                    onChange={(e) => setData('href', e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Parent Menu (Optional)</label>
                                <select
                                    value={data.parent_id}
                                    onChange={(e) => setData('parent_id', e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                >
                                    <option value="">None (Top Level)</option>
                                    {parents
                                        .filter((p) => p.id !== editing?.id)
                                        .map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.label}
                                            </option>
                                        ))}
                                </select>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <div className="flex items-center gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Order</label>
                                        <input
                                            type="number"
                                            value={data.sort_order}
                                            onChange={(e) => setData('sort_order', e.target.value)}
                                            className="w-20 px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                                        />
                                    </div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-[#0B2847] mt-5 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="rounded border-slate-300 text-[#F26522]"
                                        />
                                        Active
                                    </label>
                                </div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-bold px-6 py-2.5 rounded-lg cursor-pointer"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Delete Menu Item"
                message={`Delete "${deleteTarget?.label || ''}"?`}
                processing={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
