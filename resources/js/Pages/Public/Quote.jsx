import { Head, useForm } from '@inertiajs/react';
import { Send, CheckCircle2 } from 'lucide-react';
import PublicLayout from '../../Layouts/PublicLayout';

export default function Quote({ categories = [], selectedProduct = '', status }) {
    const firstProduct = categories.find((c) => c.products?.length)?.products[0]?.name || 'Custom Transformer Solution';

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        company_name: '',
        product_type: selectedProduct || firstProduct,
        capacity: '',
        quantity: '1',
        location: '',
        details: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/quote', {
            onSuccess: () => {
                reset();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            },
        });
    };

    return (
        <PublicLayout>
            <Head title="Get a Quote - Betelco" />

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">Request a Quotation</h1>
                <p className="text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                    Tell us about your transformer or substation requirements and our engineering team will prepare a tailored quote.
                </p>
            </div>

            <section className="py-14 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10">
                        {status && (
                            <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3.5 text-sm text-emerald-700 flex items-center gap-2.5">
                                <CheckCircle2 className="w-5 h-5 shrink-0" />
                                <span>{status}</span>
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <h2 className="text-base font-bold text-[#0B2847] border-b border-slate-100 pb-2 mb-4">
                                    1. Contact Information
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Full Name *</label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            placeholder="Your full name"
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                            required
                                        />
                                        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Phone Number *</label>
                                        <input
                                            type="text"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            placeholder="+880 1XXX-XXXXXX"
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                            required
                                        />
                                        {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Email Address</label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="you@company.com"
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Company / Organization</label>
                                        <input
                                            type="text"
                                            value={data.company_name}
                                            onChange={(e) => setData('company_name', e.target.value)}
                                            placeholder="Company name"
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h2 className="text-base font-bold text-[#0B2847] border-b border-slate-100 pb-2 mb-4">
                                    2. Product &amp; Project Specifications
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Product Type *</label>
                                        <select
                                            value={data.product_type}
                                            onChange={(e) => setData('product_type', e.target.value)}
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#F26522]"
                                        >
                                            {categories.map((cat) =>
                                                cat.products?.length > 0 ? (
                                                    <optgroup key={cat.id} label={cat.name}>
                                                        {cat.products.map((p) => (
                                                            <option key={p.id} value={p.name}>
                                                                {p.name}
                                                            </option>
                                                        ))}
                                                    </optgroup>
                                                ) : null
                                            )}
                                            <option value="Custom Transformer Solution">Custom Transformer Solution</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Capacity (kVA / MVA)</label>
                                        <input
                                            type="text"
                                            value={data.capacity}
                                            onChange={(e) => setData('capacity', e.target.value)}
                                            placeholder="e.g. 500 kVA, 5 MVA"
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Quantity *</label>
                                        <input
                                            type="text"
                                            value={data.quantity}
                                            onChange={(e) => setData('quantity', e.target.value)}
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-[#0B2847] mb-1">Project Location</label>
                                        <input
                                            type="text"
                                            value={data.location}
                                            onChange={(e) => setData('location', e.target.value)}
                                            placeholder="e.g. Dhaka, Chattogram"
                                            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                        />
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                        Additional Technical Details
                                    </label>
                                    <textarea
                                        rows={4}
                                        value={data.details}
                                        onChange={(e) => setData('details', e.target.value)}
                                        placeholder="Voltage ratio (e.g. 33/11 kV), cooling type, delivery timeline, etc."
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F26522]"
                                    />
                                </div>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-7 py-3 rounded-lg shadow-sm transition-colors cursor-pointer"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{processing ? 'Submitting...' : 'Submit Quote Request'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
