import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import {
    Plus,
    Pencil,
    Trash2,
    X,
    CheckCircle2,
    XCircle,
    Wrench,
    Settings,
    ClipboardCheck,
    Building2,
    ShieldCheck,
    Zap,
    Layers,
    Flame,
    Factory,
} from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';
import RichTextEditor from '../../../Components/Admin/RichTextEditor';

const iconMap = {
    Wrench,
    Settings,
    ClipboardCheck,
    Building2,
    ShieldCheck,
    Zap,
    Layers,
    Flame,
    Factory,
};
const iconOptions = Object.keys(iconMap);

export default function Index({ services = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        icon: 'Wrench',
        short_description: '',
        description: '',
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
            name: item.name || '',
            icon: item.icon || 'Wrench',
            short_description: item.short_description || '',
            description: item.description || '',
            sort_order: item.sort_order ?? 0,
            is_active: Boolean(item.is_active),
        });
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/services/${editing.id}` : '/admin/services', {
            onSuccess: () => {
                setModalOpen(false);
                reset();
            },
        });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/services/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Services">
            <Head title="Services - Betelco Admin" />
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Services</h2>
                        <p className="text-xs text-slate-500">Manage services displayed on the Services page.</p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                    >
                        <Plus className="w-4 h-4" /> Add Service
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
                                <th className="px-5 py-3.5 font-semibold">Icon</th>
                                <th className="px-5 py-3.5 font-semibold">Service Name</th>
                                <th className="px-5 py-3.5 font-semibold">Order</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {services.map((item) => {
                                const Icon = iconMap[item.icon] || Wrench;
                                return (
                                    <tr key={item.id} className="hover:bg-slate-50">
                                        <td className="px-5 py-3">
                                            <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#F26522] flex items-center justify-center">
                                                <Icon className="w-4 h-4" />
                                            </div>
                                        </td>
                                        <td className="px-5 py-3">
                                            <p className="font-bold text-[#0B2847]">{item.name}</p>
                                            <p className="text-xs text-slate-500 line-clamp-1">{item.short_description}</p>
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
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white z-10">
                            <h3 className="text-base font-bold text-[#0B2847]">
                                {editing ? 'Edit Service' : 'Add Service'}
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
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Service Name *</label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                        required
                                    />
                                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Icon</label>
                                    <select
                                        value={data.icon}
                                        onChange={(e) => setData('icon', e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                                    >
                                        {iconOptions.map((ic) => (
                                            <option key={ic} value={ic}>{ic}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Short Description</label>
                                <textarea
                                    rows={2}
                                    value={data.short_description}
                                    onChange={(e) => setData('short_description', e.target.value)}
                                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1.5">Full Description</label>
                                <RichTextEditor
                                    value={data.description}
                                    onChange={(html) => setData('description', html)}
                                />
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
                                    {processing ? 'Saving...' : 'Save Service'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Delete Service"
                message={`Delete "${deleteTarget?.name || ''}"?`}
                processing={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
