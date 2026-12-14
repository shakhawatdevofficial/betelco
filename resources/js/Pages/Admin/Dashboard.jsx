import { Head, Link } from '@inertiajs/react';
import {
    Package,
    FolderKanban,
    MessageSquareQuote,
    Handshake,
    Plus,
    ArrowUpRight,
    Settings,
} from 'lucide-react';
import AdminLayout from '../../Layouts/AdminLayout';

export default function Dashboard({ stats = {}, recentQuotes = [] }) {
    const statCards = [
        {
            label: 'Total Products',
            value: stats.totalProducts ?? 0,
            change: `${stats.activeProducts ?? 0} active in catalog`,
            icon: Package,
            color: 'bg-orange-50 text-[#F26522]',
        },
        {
            label: 'Total Projects',
            value: stats.totalProjects ?? 0,
            change: `${stats.activeProjects ?? 0} active on home`,
            icon: FolderKanban,
            color: 'bg-blue-50 text-[#0B2847]',
        },
        {
            label: 'Quote Requests',
            value: stats.totalQuotes ?? 0,
            change: `${stats.pendingQuotes ?? 0} pending review`,
            icon: MessageSquareQuote,
            color: 'bg-emerald-50 text-emerald-600',
        },
        {
            label: 'Total Clients',
            value: stats.totalClients ?? 0,
            change: `${stats.activeClients ?? 0} active clients`,
            icon: Handshake,
            color: 'bg-purple-50 text-purple-600',
        },
    ];
    return (
        <AdminLayout title="Dashboard">
            <Head title="Dashboard - Betelco Admin" />

            <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {statCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.label}
                                className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between"
                            >
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                        {card.label}
                                    </p>
                                    <p className="text-2xl font-extrabold text-[#0B2847] mt-1">
                                        {card.value}
                                    </p>
                                    <p className="text-xs text-slate-500 mt-1">{card.change}</p>
                                </div>
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                                    <Icon className="w-6 h-6" />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Recent Quote Requests */}
                    <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <h2 className="text-sm font-bold text-[#0B2847]">Recent Quote Requests</h2>
                            <Link
                                href="/admin/quotes"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F26522] hover:underline"
                            >
                                <span>View All</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold">Client / Company</th>
                                        <th className="px-6 py-3 font-semibold">Product</th>
                                        <th className="px-6 py-3 font-semibold">Date</th>
                                        <th className="px-6 py-3 font-semibold">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {recentQuotes.map((item) => (
                                        <tr key={item.id} className="hover:bg-slate-50">
                                            <td className="px-6 py-3.5 font-semibold text-[#0B2847]">
                                                {item.company || item.name}
                                            </td>
                                            <td className="px-6 py-3.5 text-slate-600">{item.product_type}</td>
                                            <td className="px-6 py-3.5 text-slate-500 text-xs">
                                                {item.created_at ? new Date(item.created_at).toLocaleDateString() : ''}
                                            </td>
                                            <td className="px-6 py-3.5">
                                                <span
                                                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                                        item.status === 'Pending'
                                                            ? 'bg-amber-100 text-amber-700'
                                                            : item.status === 'Reviewed'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : 'bg-emerald-100 text-emerald-700'
                                                    }`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-xs p-6">
                        <h2 className="text-sm font-bold text-[#0B2847] mb-4">Quick Actions</h2>
                        <div className="space-y-2.5">
                            {[
                                { label: 'Add New Product', href: '/admin/products', icon: Plus },
                                { label: 'Add New Project', href: '/admin/projects', icon: Plus },
                                { label: 'Publish News Article', href: '/admin/news', icon: Plus },
                                { label: 'Manage Site Settings', href: '/admin/settings', icon: Settings },
                            ].map((action) => {
                                const Icon = action.icon;
                                return (
                                    <Link
                                        key={action.label}
                                        href={action.href}
                                        className="flex items-center justify-between px-4 py-3 rounded-lg border border-slate-200 hover:border-[#F26522] hover:bg-orange-50/40 text-sm font-semibold text-[#0B2847] transition-colors"
                                    >
                                        <span>{action.label}</span>
                                        <Icon className="w-4 h-4 text-[#F26522]" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
