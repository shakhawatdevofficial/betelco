import { useForm, usePage } from '@inertiajs/react';
import { MapPin, Mail, Phone, Clock, Send, MessageCircle } from 'lucide-react';

export default function ContactSection({ contact }) {
    const { props } = usePage();
    const status = props?.status;

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        phone: '',
        name: '',
        company_name: '',
        message: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <section id="contact" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center justify-center gap-2 mb-2">
                        <span className="text-[#F26522] font-extrabold text-lg leading-none">/</span>
                        <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide uppercase text-[#0B2847]">
                            CONTACT US
                        </h2>
                    </div>
                    <p className="text-slate-600 text-sm sm:text-base">
                        Get in touch with our team for transformer inquiries, quotes, or technical support.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left: Contact Info */}
                    <div className="lg:col-span-5 bg-[#0B2847] text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
                        <div>
                            <div className="flex items-center gap-2.5 text-[#F26522] font-bold text-sm uppercase tracking-wide mb-2">
                                <MapPin className="w-4 h-4 shrink-0" />
                                <span>{contact?.office_title || 'Head Office'}</span>
                            </div>
                            <p className="text-sm text-slate-200 whitespace-pre-line leading-relaxed">
                                {contact?.address ||
                                    'Mahtab Center (11th Flr)\n177 Shaheed Sayed Nazrul Islam Sarani\nBijoynagar, Dhaka 1000, Bangladesh'}
                            </p>
                            <p className="inline-flex items-center gap-2 text-xs text-slate-300 mt-2">
                                <Clock className="w-3.5 h-3.5 text-[#F26522]" />
                                <span>{contact?.office_hours || 'Office Hours: 10AM – 6PM Sat-Thu'}</span>
                            </p>
                        </div>

                        <div className="border-t border-white/10 pt-5">
                            <div className="flex items-center gap-2.5 text-[#F26522] font-bold text-sm uppercase tracking-wide mb-1.5">
                                <Mail className="w-4 h-4 shrink-0" />
                                <span>Email</span>
                            </div>
                            <a
                                href={`mailto:${contact?.email || 'info@betelcobd.com'}`}
                                className="text-sm text-slate-200 hover:text-white transition-colors"
                            >
                                {contact?.email || 'info@betelcobd.com'}
                            </a>
                        </div>

                        <div className="border-t border-white/10 pt-5">
                            <div className="flex items-center gap-2.5 text-[#F26522] font-bold text-sm uppercase tracking-wide mb-1.5">
                                <Phone className="w-4 h-4 shrink-0" />
                                <span>Customer Service (24/7) + WhatsApp</span>
                            </div>
                            <a
                                href={`tel:${(contact?.phone || '+88 01742443344').replace(/\s+/g, '')}`}
                                className="text-base font-bold text-white hover:text-[#F26522] transition-colors block"
                            >
                                {contact?.phone || '+88 01742443344'}
                            </a>
                            {contact?.whatsapp_url && (
                                <a
                                    href={contact.whatsapp_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 mt-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                                >
                                    <MessageCircle className="w-4 h-4" />
                                    <span>Chat on WhatsApp</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
                        {status && (
                            <div className="mb-5 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                        Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Your full name"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#F26522]"
                                        required
                                    />
                                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        placeholder="+880 1XXX-XXXXXX"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#F26522]"
                                        required
                                    />
                                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="you@company.com"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#F26522]"
                                    />
                                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        value={data.company_name}
                                        onChange={(e) => setData('company_name', e.target.value)}
                                        placeholder="Your organization"
                                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#F26522]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-[#0B2847] mb-1">
                                    What Betelco Products/Services can we help you with? *
                                </label>
                                <textarea
                                    rows={4}
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Tell us about your transformer or substation requirements..."
                                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:border-[#F26522]"
                                    required
                                />
                                {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                            </div>

                            <div>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center gap-2 bg-[#F26522] hover:bg-[#d95417] disabled:opacity-60 text-white text-sm font-bold px-6 py-3 rounded-lg shadow-xs transition-colors cursor-pointer"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{processing ? 'Submitting...' : 'Submit'}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
