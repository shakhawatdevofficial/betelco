import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import ContactSection from '../../Components/Public/ContactSection';

export default function Contact({ contact }) {
    return (
        <PublicLayout>
            <Head title="Contact Us - Betelco" />
            <div className="bg-[#0B2847] text-white py-12 text-center">
                <h1 className="text-3xl sm:text-4xl font-extrabold">Contact Us</h1>
                <p className="text-sm text-slate-300 mt-2">
                    Bengal Telecommunication &amp; Electric Corp. (Pvt.) Ltd.
                </p>
            </div>
            <ContactSection contact={contact} />
        </PublicLayout>
    );
}
