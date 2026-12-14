import React, { useState } from 'react';
import { useForm, usePage, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import { Plus, Pencil, Trash2, X, Upload, CheckCircle2, XCircle, Play } from 'lucide-react';

export default function VideosIndex({ videos = [] }) {
    const { flash } = usePage().props;
    const status = flash?.status;

    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [preview, setPreview] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        video_url: '',
        thumbnail: null,
        sort_order: 0,
        is_active: true,
    });

    const openAdd = () => {
        setEditing(null);
        reset();
        setData({ title: '', video_url: '', thumbnail: null, sort_order: 0, is_active: true });
        setPreview(null);
        setModalOpen(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        setData({
            title: item.title || '',
            video_url: item.video_url || '',
            thumbnail: null,
            sort_order: item.sort_order ?? 0,
            is_active: Boolean(item.is_active),
        });
        setPreview(item.thumbnail || null);
        setModalOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        const url = editing ? `/admin/videos/${editing.id}` : '/admin/videos';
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
        router.delete(`/admin/videos/${deleteTarget.id}`, {
            onSuccess: () => setDeleteTarget(null),
        });
    };

    return (
        <AdminLayout title="Video Gallery">
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-[#0B2847]">Video Gallery</h2>
                        <p className="text-sm text-slate-500">Manage homepage video cards, thumbnails, and links.</p>
                    </div>
                    <button
                        type="button"
                        onClick={openAdd}
                        className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95316] text-white text-sm font-semibold px-4 py-2.5 rounded-lg cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Video</span>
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
                                <th className="px-5 py-3.5 font-semibold">Thumbnail</th>
                                <th className="px-5 py-3.5 font-semibold">Title</th>
                                <th className="px-5 py-3.5 font-semibold">Order</th>
                                <th className="px-5 py-3.5 font-semibold">Status</th>
                                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {videos.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="px-5 py-3">
                                        <div className="relative w-24 h-14 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                                            {item.thumbnail ? (
                                                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                                            ) : (
                                                <Play className="w-5 h-5 text-slate-400" />
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-3">
                                        <p className="font-bold text-[#0B2847]">{item.title}</p>
                                        <p className="text-xs text-slate-400 truncate max-w-xs">{item.video_url}</p>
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
                            {!videos.length && (
                                <tr>
                                    <td colSpan="5" className="px-5 py-10 text-center text-slate-400">
                                        No videos added yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="text-base font-bold text-[#0B2847]">{editing ? 'Edit Video' : 'Add Video'}</h3>
                            <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={submit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1.5">Thumbnail Image</label>
                                {preview && <img src={preview} alt="Preview" className="w-full h-36 object-cover rounded-lg border border-slate-200 mb-2" />}
                                <label className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#0B2847] px-4 py-2 rounded-lg cursor-pointer">
                                    <Upload className="w-4 h-4 text-[#F26522]" />
                                    <span>{preview ? 'Change Thumbnail' : 'Upload Thumbnail'}</span>
                                    <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files[0]; if (f) { setData('thumbnail', f); setPreview(URL.createObjectURL(f)); } }} className="hidden" />
                                </label>
                                {errors.thumbnail && <p className="text-xs text-red-600 mt-1">{errors.thumbnail}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Video Title *</label>
                                <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                                {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">Video URL (YouTube / Vimeo / Link) *</label>
                                <input type="url" value={data.video_url} onChange={(e) => setData('video_url', e.target.value)} placeholder="https://www.youtube.com/watch?v=..." className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" required />
                                {errors.video_url && <p className="text-xs text-red-600 mt-1">{errors.video_url}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4 items-center">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Sort Order</label>
                                    <input type="number" value={data.sort_order} onChange={(e) => setData('sort_order', e.target.value)} className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm" />
                                </div>
                                <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2847] mt-5 cursor-pointer">
                                    <input type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="rounded text-[#F26522]" />
                                    <span>Active</span>
                                </label>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 cursor-pointer">Cancel</button>
                                <button type="submit" disabled={processing} className="px-5 py-2 rounded-lg bg-[#F26522] hover:bg-[#d95316] text-white text-sm font-semibold cursor-pointer disabled:opacity-50">
                                    {processing ? 'Saving...' : 'Save'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {deleteTarget && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 space-y-4">
                        <h3 className="text-base font-bold text-[#0B2847]">Delete Video?</h3>
                        <p className="text-sm text-slate-600">Are you sure you want to delete <strong>{deleteTarget.title}</strong>?</p>
                        <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setDeleteTarget(null)} className="px-4 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 cursor-pointer">Cancel</button>
                            <button type="button" onClick={confirmDelete} className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold cursor-pointer">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
