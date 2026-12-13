import { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Plus, Pencil, Trash2, X, CheckCircle2, XCircle } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

const iconOptions = ['ClipboardPen', 'Layers', 'Factory', 'FlaskConical', 'Truck'];

export default function Index({ steps = [], status }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        title: '',
        subtitle: '',
        icon: 'ClipboardPen',
        sort_order: 0,
        is_active: true,
    });

    const openCreate = () => { setEditing(null); reset(); setModalOpen(true); };
    const openEdit = (item) => {
        setEditing(item);
        setData({ title: item.title, subtitle: item.subtitle || '', icon: item.icon || 'ClipboardPen', sort_order: item.sort_order ?? 0, is_active: Boolean(item.is_active) });
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/manufacturing-process/${editing.id}` : '/admin/manufacturing-process', {
            onSuccess: () => { setModalOpen(false); reset(); },
        });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/manufacturing-process/${deleteTarget.id}`, { onFinish: () => { setDeleting(false); setDeleteTarget(null); } });
    };

    return (
        <AdminLayout title="Manufacturing Process">
            <Head title="Manufacturing Process - Betelco Admin" />
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">Manufacturing Process</h2>
                        <p className="text-xs text-slate-500">Manage process steps shown on the homepage.</p>
                    </div>
                    <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer">
                        <Plus className="w-4 h-4" /> Add Step
                    </button>
                </div>

                {status && <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">{status}</div>}

                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                            <tr>
                                <th className="px-5 py-3.5 font-semibold">Title &amp; Subtitle</th>
                                <th className="px-5 py-3.5 font-semibold">Icon</th>
                                <th className="px-5 py-3.5 font-semibold">Order</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {steps.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3 font-bold text-[#0B2847]">{item.title} {item.subtitle}</td>
                                    <td className="px-5 py-3 text-slate-600">{item.icon}</td>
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
                                        <button type="button" onClick={() => setDeleteTarget(item)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /> Delete</button>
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
                            <h3 className="text-base font-bold text-[#0B2847]">{editing ? 'Edit Step' : 'Add Step'}</h3>
                            <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={submit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Title *</label>
                                <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Subtitle</label>
                                <input type="text" value={data.subtitle} onChange={(e) => setData('subtitle', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Icon</label>
                                <select value={data.icon} onChange={(e) => setData('icon', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm">
                                    {iconOptions.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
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

            <ConfirmModal open={Boolean(deleteTarget)} title="Delete Step" message={`Delete "${deleteTarget?.title || ''}"?`} processing={deleting} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />
        </AdminLayout>
    );
}
