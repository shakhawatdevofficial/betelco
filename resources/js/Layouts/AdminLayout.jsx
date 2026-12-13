import { useState } from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
import {
    LayoutDashboard,
    Images,
    Package,
    Layers,
    FolderKanban,
    Newspaper,
    FileText,
    Handshake,
    MessageSquareQuote,
    Mail,
    Settings,
    LogOut,
    ExternalLink,
    Menu,
    X,
    Bell,
    Search,
    ChevronDown,
    User,
    KeyRound,
    ShieldCheck,
    Info,
    Factory,
    CheckSquare,
    FolderTree,
} from 'lucide-react';

const navGroups = [
    {
        title: 'Overview',
        items: [{ label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard }],
    },
    {
        title: 'Website Content',
        items: [
            { label: 'Hero Sliders', href: '/admin/sliders', icon: Images },
            { label: 'Trust Badges', href: '/admin/trust-badges', icon: ShieldCheck },
            { label: 'About Section', href: '/admin/about', icon: Info },
            { label: 'Product Categories', href: '/admin/categories', icon: FolderTree },
            { label: 'Products', href: '/admin/products', icon: Package },
            { label: 'Solutions', href: '/admin/solutions', icon: Layers },
            { label: 'Manufacturing', href: '/admin/manufacturing-process', icon: Factory },
            { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
            { label: 'Why Choose Us', href: '/admin/why-choose-us', icon: CheckSquare },
            { label: 'News & Updates', href: '/admin/news', icon: Newspaper },
            { label: 'Resources (PDF)', href: '/admin/resources', icon: FileText },
            { label: 'Clients', href: '/admin/clients', icon: Handshake },
        ],
    },
    {
        title: 'Inquiries',
        items: [
            { label: 'Quote Requests', href: '/admin/quotes', icon: MessageSquareQuote },
            { label: 'Contact Messages', href: '/admin/messages', icon: Mail },
        ],
    },
    {
        title: 'System',
        items: [
            { label: 'Contact Info', href: '/admin/contact-settings', icon: Mail },
            { label: 'Site Settings', href: '/admin/settings', icon: Settings },
        ],
    },
];

export default function AdminLayout({ title = 'Dashboard', children }) {
    const { url, props } = usePage();
    const user = props?.auth?.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const { post } = useForm();

    const handleLogout = (e) => {
        e.preventDefault();
        post('/admin/logout');
    };

    return (
        <div className="min-h-screen flex bg-slate-100 text-slate-900">
            {/* Mobile Backdrop */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0B2847] text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
                    <Link href="/admin/dashboard" className="bg-white rounded-md px-2.5 py-1">
                        <img src="/images/logo.png" alt="Betelco" className="h-7 w-auto object-contain" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="lg:hidden text-slate-300 hover:text-white cursor-pointer"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
                    {navGroups.map((group) => (
                        <div key={group.title}>
                            <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                                {group.title}
                            </p>
                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active = url.startsWith(item.href);
                                    return (
                                        <Link
                                            key={item.label}
                                            href={item.href}
                                            onClick={() => setSidebarOpen(false)}
                                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                                active
                                                    ? 'bg-[#F26522] text-white shadow-sm'
                                                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                                            }`}
                                        >
                                            <Icon className="w-4 h-4 shrink-0" />
                                            <span>{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="p-3 border-t border-white/10 space-y-1 shrink-0">
                    <a
                        href="/"
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                    >
                        <ExternalLink className="w-4 h-4" />
                        <span>View Live Website</span>
                    </a>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-red-500/20 hover:text-white transition-colors cursor-pointer"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                        <h1 className="text-base sm:text-lg font-bold text-[#0B2847]">{title}</h1>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4">
                        {/* Search */}
                        <div className="hidden md:flex items-center bg-slate-100 rounded-lg px-3 py-1.5 w-64">
                            <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-transparent text-sm text-slate-700 placeholder-slate-400 focus:outline-none w-full"
                            />
                        </div>

                        {/* Notifications */}
                        <button
                            type="button"
                            className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F26522]" />
                        </button>

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2.5 pl-2 pr-1 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                                <div className="w-8 h-8 rounded-full bg-[#0B2847] text-white flex items-center justify-center text-xs font-bold overflow-hidden">
                                    {user?.image ? (
                                        <img
                                            src={`/storage/${user.image}`}
                                            alt={user.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        user?.name?.[0] || 'A'
                                    )}
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-xs font-bold text-[#0B2847] leading-none">
                                        {user?.name || 'Betelco Admin'}
                                    </p>
                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                        {user?.email || 'admin@betelco.com'}
                                    </p>
                                </div>
                                <ChevronDown className="w-4 h-4 text-slate-400" />
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                                    <Link
                                        href="/admin/profile"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                    >
                                        <User className="w-4 h-4 text-slate-400" />
                                        <span>Profile</span>
                                    </Link>
                                    <Link
                                        href="/admin/change-password"
                                        onClick={() => setProfileOpen(false)}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                    >
                                        <KeyRound className="w-4 h-4 text-slate-400" />
                                        <span>Change Password</span>
                                    </Link>
                                    <div className="my-1 border-t border-slate-100" />
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-4 sm:p-6">{children}</main>
            </div>
        </div>
    );
}
