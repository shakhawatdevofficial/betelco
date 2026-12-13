import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Trash2, Eye, X } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

export default function Index({ quotes = [], status }) {
    const [selected, setSelected] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const updateStatus = (quoteId, newStatus) => {
        router.post(`/admin/quotes/${quoteId}/status`, { status: newStatus }, { preserveScroll: true });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/quotes/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Quote Requests">
            <Head title="Quote Requests - Betelco Admin" />
            <div className="space-y-5">
                <div>
                    <h2 className="text-lg font-bold text-[#0B2847]">Quotation Requests</h2>
                    <p className="text-xs text-slate-500">Review and manage customer quotation requests.</p>
                </div>

                {status && <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">{status}</div>}

                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                                <tr>
                                    <th className="px-5 py-3.5 font-semibold">Client</th>
                                    <th className="px-5 py-3.5 font-semibold">Product &amp; Specs</th>
                                    <th className="px-5 py-3.5 font-semibold">Status</th>
                                    <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {quotes.map((q) => (
                                    <tr key={q.id} className="hover:bg-slate-50">
                                        <td className="px-5 py-3.5">
                                            <p className="font-bold text-[#0B2847]">{q.name}</p>
                                            <p className="text-xs text-slate-500">{q.phone} {q.email ? `• ${q.email}` : ''}</p>
                                            {q.company_name && <p className="text-xs text-[#F26522]">{q.company_name}</p>}
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <p className="font-semibold text-[#0B2847]">{q.product_type}</p>
                                            <p className="text-xs text-slate-500">
                                                {q.capacity ? `${q.capacity} • ` : ''}Qty: {q.quantity} {q.location ? `• ${q.location}` : ''}
                                            </p>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <select
                                                value={q.status}
                                                onChange={(e) => updateStatus(q.id, e.target.value)}
                                                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                                                    q.status === 'Pending'
                                                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                                                        : q.status === 'Reviewed'
                                                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                                                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                }`}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Reviewed">Reviewed</option>
                                                <option value="Responded">Responded</option>
                                            </select>
                                        </td>
                                        <td className="px-5 py-3.5 text-right space-x-2">
                                            <button
                                                type="button"
                                                onClick={() => setSelected(q)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B2847] cursor-pointer"
                                            >
                                                <Eye className="w-3.5 h-3.5" /> View
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setDeleteTarget(q)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 cursor-pointer"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" /> Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {!quotes.length && (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-10 text-center text-slate-500">No quote requests yet.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Details Modal */}
            {selected && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">Quote Request Details</h3>
                            <button type="button" onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
                        </div>
                        <div className="p-6 space-y-3 text-sm">
                            <p><span className="font-bold text-[#0B2847]">Name:</span> {selected.name}</p>
                            <p><span className="font-bold text-[#0B2847]">Phone:</span> {selected.phone}</p>
                            {selected.email && <p><span className="font-bold text-[#0B2847]">Email:</span> {selected.email}</p>}
                            {selected.company_name && <p><span className="font-bold text-[#0B2847]">Company:</span> {selected.company_name}</p>}
                            <p><span className="font-bold text-[#0B2847]">Product:</span> {selected.product_type}</p>
                            {selected.capacity && <p><span className="font-bold text-[#0B2847]">Capacity:</span> {selected.capacity}</p>}
                            <p><span className="font-bold text-[#0B2847]">Quantity:</span> {selected.quantity}</p>
                            {selected.location && <p><span className="font-bold text-[#0B2847]">Location:</span> {selected.location}</p>}
                            {selected.details && (
                                <div>
                                    <p className="font-bold text-[#0B2847] mb-1">Technical Details:</p>
                                    <p className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">{selected.details}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <ConfirmModal open={Boolean(deleteTarget)} title="Delete Quote Request" message={`Delete quote from "${deleteTarget?.name || ''}"?`} processing={deleting} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />
        </AdminLayout>
    );
}
