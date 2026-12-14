import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';

const toRoman = (num) => {
    const romans = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];
    return romans[num] || num + 1;
};

export default function Careers({ careers = [] }) {
    return (
        <PublicLayout>
            <Head title="Careers - Betelco" />

            <div className="bg-[#0B2847] text-white py-12 text-center px-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold">Careers</h1>
                <p className="text-sm text-slate-300 mt-2">
                    Join our engineering and sales team at Betelco
                </p>
            </div>

            <section className="py-14 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#F26522] mb-6">
                        Current Openings
                    </h2>

                    <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-xs">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-semibold text-slate-600">
                                    <th className="px-6 py-4">Position</th>
                                    <th className="px-6 py-4 text-center w-40 border-l border-slate-200">
                                        No. of Vacancies
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 text-sm">
                                {careers.map((job, idx) => (
                                    <tr key={job.id} className="hover:bg-slate-50/50">
                                        <td className="px-6 py-5 space-y-2">
                                            <h3 className="text-base font-bold text-[#0B2847]">
                                                {toRoman(idx)}) {job.title}:
                                            </h3>
                                            <p className="text-slate-700 leading-relaxed">
                                                <span className="font-bold text-[#0B2847]">Experience:</span>{' '}
                                                {job.experience}
                                            </p>
                                            <p className="text-slate-700">
                                                <span className="font-bold text-[#0B2847]">Education:</span>{' '}
                                                {job.education}
                                            </p>
                                            <p className="text-slate-700">
                                                <span className="font-bold text-[#0B2847]">Email resume:</span>{' '}
                                                <a
                                                    href={`mailto:${job.email}?subject=${encodeURIComponent(job.title)}`}
                                                    className="text-[#F26522] font-semibold hover:underline"
                                                >
                                                    {job.email}
                                                </a>
                                                <br />
                                                <span className="text-xs text-slate-500">
                                                    Please mention title of position applying for in email subject line
                                                </span>
                                            </p>
                                            <p className="text-slate-700">
                                                <span className="font-bold text-[#0B2847]">Application deadline:</span>{' '}
                                                {job.deadline}
                                            </p>
                                        </td>
                                        <td className="px-6 py-5 text-center align-top font-bold text-base text-[#0B2847] border-l border-slate-200">
                                            {job.vacancies}
                                        </td>
                                    </tr>
                                ))}

                                {!careers.length && (
                                    <tr>
                                        <td colSpan={2} className="px-6 py-10 text-center text-slate-500">
                                            No current job openings. Please check back later.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
