import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import ClienteleSection from '../../Components/Public/ClienteleSection';

export default function Clientele({ clients = [] }) {
    return (
        <PublicLayout>
            <Head title="Clientele - Betelco" />

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">Our Clientele</h1>
                <p className="text-sm text-slate-300 mt-2 max-w-xl mx-auto">
                    Trusted by leading organizations, industries, and institutions across Bangladesh.
                </p>
            </div>

            <ClienteleSection clients={clients} showHeader={false} />
        </PublicLayout>
    );
}
