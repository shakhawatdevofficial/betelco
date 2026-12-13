import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmModal({
    open,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Delete',
    cancelText = 'Cancel',
    processing = false,
    onConfirm,
    onCancel,
}) {
    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-200 ${
                open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
            }`}
        >
            {/* Backdrop */}
            <div
                onClick={onCancel}
                className="absolute inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity duration-200"
            />

            {/* Modal Card */}
            <div
                className={`relative bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md p-6 transition-all duration-200 ${
                    open ? 'scale-100 translate-y-0 opacity-100' : 'scale-95 translate-y-2 opacity-0'
                }`}
            >
                <button
                    type="button"
                    onClick={onCancel}
                    className="absolute right-4 top-4 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-full bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 pt-0.5">
                        <h3 className="text-base font-bold text-[#0B2847]">{title}</h3>
                        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{message}</p>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={processing}
                        className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                        {cancelText}
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={processing}
                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                    >
                        {processing ? 'Deleting...' : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
