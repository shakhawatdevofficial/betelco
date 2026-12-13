import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Trash2, CheckCircle2, MailOpen } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

export default function Index({ messages = [], status }) {
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const confirmDelete = () => {
        if (!deleteTarget) return;
        setDeleting(true);
        router.delete(`/admin/messages/${deleteTarget.id}`, {
            onFinish: () => {
                setDeleting(false);
                setDeleteTarget(null);
            },
        });
    };

    return (
        <AdminLayout title="Contact Messages">
            <Head title="Contact Messages - Betelco Admin" />
            <div className="space-y-5">
                <div>
                    <h2 className="text-lg font-bold text-[#0B2847]">Contact Messages</h2>
                    <p className="text-xs text-slate-500">View inquiries submitted from the website contact form.</p>
                </div>

                {status && <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">{status}</div>}

                <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                            <tr>
                                <th className="px-5 py-3.5 font-semibold">Sender</th>
                                <th className="px-5 py-3.5 font-semibold">Message</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {messages.map((msg) => (
                                <tr key={msg.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3.5">
                                        <p className="font-bold text-[#0B2847]">{msg.name}</p>
                                        <p className="text-xs text-slate-500">{msg.phone} {msg.email ? `• ${msg.email}` : ''}</p>
                                        {msg.company_name && <p className="text-xs text-[#F26522]">{msg.company_name}</p>}
                                    </td>
                                    <td className="px-5 py-3.5 text-slate-600 max-w-md">{msg.message}</td>
                                    <td className="px-5 py-3.5">
                                        {msg.is_read ? (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
                                                <CheckCircle2 className="w-3.5 h-3.5" /> Read
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                                                New
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-5 py-3.5 text-right space-x-2">
                                        {!msg.is_read && (
                                            <button
                                                type="button"
                                                onClick={() => router.post(`/admin/messages/${msg.id}/read`)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#0B2847] cursor-pointer"
                                            >
                                                <MailOpen className="w-3.5 h-3.5" /> Mark Read
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => setDeleteTarget(msg)}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-red-200 text-xs font-semibold text-red-600 cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {!messages.length && (
                                <tr>
                                    <td colSpan={4} className="px-5 py-10 text-center text-slate-500">No messages yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ConfirmModal open={Boolean(deleteTarget)} title="Delete Message" message={`Delete message from "${deleteTarget?.name || ''}"?`} processing={deleting} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />
        </AdminLayout>
    );
}
