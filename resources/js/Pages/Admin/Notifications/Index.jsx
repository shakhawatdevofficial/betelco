import { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Bell, CheckCheck, Trash2, Mail, MessageSquareQuote } from 'lucide-react';
import AdminLayout from '../../../Layouts/AdminLayout';
import ConfirmModal from '../../../Components/Common/ConfirmModal';

export default function Index({ items = [], status }) {
    const [deleteAllOpen, setDeleteAllOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const handleDeleteAll = () => {
        setDeleting(true);
        router.delete('/admin/notifications/delete-all', {
            onFinish: () => {
                setDeleting(false);
                setDeleteAllOpen(false);
            },
        });
    };

    return (
        <AdminLayout title="Notifications">
            <Head title="Notifications - Betelco Admin" />

            <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-[#0B2847]">All Notifications</h2>
                        <p className="text-xs text-slate-500">
                            Click any notification to mark it as read and view its details.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => router.post('/admin/notifications/mark-all-read')}
                            className="inline-flex items-center gap-2 border border-[#0B2847] text-[#0B2847] hover:bg-[#0B2847] hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                        >
                            <CheckCheck className="w-4 h-4" /> Mark All Read
                        </button>
                        {items.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setDeleteAllOpen(true)}
                                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors cursor-pointer"
                            >
                                <Trash2 className="w-4 h-4" /> Delete All
                            </button>
                        )}
                    </div>
                </div>

                {status && (
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                        {status}
                    </div>
                )}

                <div className="bg-white rounded-xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
                    {items.map((n) => {
                        const Icon = n.type === 'quote' ? MessageSquareQuote : Mail;
                        return (
                            <div
                                key={n.id}
                                className={`flex items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50 transition-colors ${
                                    !n.is_read ? 'bg-orange-50/40' : ''
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => router.post(`/admin/notifications/${n.id}/read`)}
                                    className="flex items-center gap-4 text-left flex-1 cursor-pointer"
                                >
                                    <div
                                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                            !n.is_read
                                                ? 'bg-[#F26522] text-white'
                                                : 'bg-slate-100 text-slate-500'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-bold text-[#0B2847]">{n.title}</p>
                                            {!n.is_read && (
                                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F26522] text-white">
                                                    New
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-600 mt-0.5">{n.message}</p>
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => router.delete(`/admin/notifications/${n.id}`)}
                                    className="text-slate-400 hover:text-red-600 p-2 cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        );
                    })}

                    {!items.length && (
                        <div className="py-12 text-center text-slate-500">
                            <Bell className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                            <p className="text-sm">No notifications found.</p>
                        </div>
                    )}
                </div>
            </div>

            <ConfirmModal
                open={deleteAllOpen}
                title="Delete All Notifications"
                message="Are you sure you want to delete all notifications? This action cannot be undone."
                confirmText="Delete All"
                processing={deleting}
                onConfirm={handleDeleteAll}
                onCancel={() => setDeleteAllOpen(false)}
            />
        </AdminLayout>
    );
}
