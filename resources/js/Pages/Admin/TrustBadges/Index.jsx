import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import {
    Plus,
    Pencil,
    Trash2,
    X,
    CheckCircle2,
    XCircle,
    ShieldCheck,
    Zap,
    Settings,
    Headphones,
    Leaf,
    Award,
    Factory,
} from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

const iconOptions = [
    { name: 'ShieldCheck', component: ShieldCheck },
    { name: 'Zap', component: Zap },
    { name: 'Settings', component: Settings },
    { name: 'Headphones', component: Headphones },
    { name: 'Leaf', component: Leaf },
    { name: 'Award', component: Award },
    { name: 'CheckCircle2', component: CheckCircle2 },
    { name: 'Factory', component: Factory },
];

const iconMap = Object.fromEntries(iconOptions.map((i) => [i.name, i.component]));

export default function Index({ badges = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        title: '',
        subtitle: '',
        icon: 'ShieldCheck',
        sort_order: 0,
        is_active: true,
    });

    const openCreate = () => {
        setEditing(null);
        reset();
        clearErrors();
        setModalOpen(true);
    };

    const openEdit = (badge) => {
        setEditing(badge);
        clearErrors();
        setData({
            title: badge.title || '',
            subtitle: badge.subtitle || '',
            icon: badge.icon || 'ShieldCheck',
            sort_order: badge.sort_order ?? 0,
            is_active: Boolean(badge.is_active),
        });
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        const url = editing ? `/admin/trust-badges/${editing.id}` : '/admin/trust-badges';
        post(url, {
            onSuccess: () => {
                setModalOpen(false);
                reset();
            },
        });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/trust-badges/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Trust Badges">
            <Head title="Trust Badges - Betelco Admin" />

            <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Trust Badges</h2>
                        <p className="text-xs text-slate-500">
                            Manage the highlight badges displayed below the homepage hero banner.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-xs transition-colors cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Trust Badge</span>
                    </button>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="px-5 py-3.5 font-semibold">Icon</th>
                                    <th className="px-5 py-3.5 font-semibold">Title &amp; Subtitle</th>
                                    <th className="px-5 py-3.5 font-semibold">Order</th>
                                    <th className="px-5 py-3.5 font-semibold">Status</th>
                                    <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {badges.map((badge) => {
                                    const Icon = iconMap[badge.icon] || ShieldCheck;
                                    return (
                                        <tr key={badge.id} className="hover:bg-slate-50">
                                            <td className="px-5 py-3">
                                                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#F26522] flex items-center justify-center">
                                                    <Icon className="w-5 h-5" />
                                                </div>
                                            </td>
                                            <td className="px-5 py-3">
                                                <p className="font-bold text-[#0B2847]">
                                                    {badge.title} {badge.subtitle}
                                                </p>
                                            </td>
                                            <td className="px-5 py-3 text-slate-600 font-medium">
                                                {badge.sort_order}
                                            </td>
                                            <td className="px-5 py-3">
                                                {badge.is_active ? (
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
                                                    onClick={() => openEdit(badge)}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#0B2847] text-xs font-semibold text-[#0B2847] cursor-pointer"
                                                >
                                                    <Pencil className="w-3.5 h-3.5" />
                                                    <span>Edit</span>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setDeleteTarget(badge)}
                                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-600 cursor-pointer"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                    <span>Delete</span>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">
                                {editing ? 'Edit Trust Badge' : 'Add Trust Badge'}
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
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Title *</label>
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        placeholder="e.g. ISO/BSTI"
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                        required
                                    />
                                    {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Subtitle</label>
                                    <input
                                        type="text"
                                        value={data.subtitle}
                                        onChange={(e) => setData('subtitle', e.target.value)}
                                        placeholder="e.g. Certified"
                                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-2">Select Icon</label>
                                <div className="grid grid-cols-4 gap-2">
                                    {iconOptions.map((item) => {
                                        const Icon = item.component;
                                        const selected = data.icon === item.name;
                                        return (
                                            <button
                                                key={item.name}
                                                type="button"
                                                onClick={() => setData('icon', item.name)}
                                                className={`flex flex-col items-center gap-1 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                                                    selected
                                                        ? 'border-[#F26522] bg-orange-50 text-[#F26522] font-semibold'
                                                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                                                }`}
                                            >
                                                <Icon className="w-5 h-5" />
                                                <span className="truncate w-full text-center text-[10px]">{item.name}</span>
                                            </button>
                                        );
                                    })}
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
                                    {processing ? 'Saving...' : editing ? 'Update Badge' : 'Create Badge'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <ConfirmModal
                open={Boolean(deleteTarget)}
                title="Delete Trust Badge"
                message={`Are you sure you want to delete "${deleteTarget?.title || ''}"?`}
                confirmText="Delete"
                processing={deleting}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
