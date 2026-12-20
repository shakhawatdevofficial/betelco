export default function SeoFields({ data, setData }) {
    return (
        <div className="pt-3 border-t border-slate-200 space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                SEO Settings (Optional)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Meta Title</label>
                    <input
                        type="text"
                        value={data.meta_title || ''}
                        onChange={(e) => setData('meta_title', e.target.value)}
                        placeholder="SEO title..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                </div>
                <div>
                    <label className="block text-xs font-bold text-[#0B2847] mb-1">Meta Keywords</label>
                    <input
                        type="text"
                        value={data.meta_keywords || ''}
                        onChange={(e) => setData('meta_keywords', e.target.value)}
                        placeholder="keyword1, keyword2..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                </div>
            </div>
            <div>
                <label className="block text-xs font-bold text-[#0B2847] mb-1">Meta Description</label>
                <textarea
                    rows={2}
                    value={data.meta_description || ''}
                    onChange={(e) => setData('meta_description', e.target.value)}
                    placeholder="Brief SEO description..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
            </div>
        </div>
    );
}
