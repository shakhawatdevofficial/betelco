import { useEffect, useRef, useState } from 'react';
import { Link, router, useForm, usePage } from '@inertiajs/react';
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
    Briefcase,
} from 'lucide-react';

const navGroups = [
    {
        title: 'Overview',
        items: [{ label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard }],
    },
    {
        title: 'Website Content',
        items: [
            { label: 'Navbar Menu', href: '/admin/nav-items', icon: Menu },
            { label: 'Hero Sliders', href: '/admin/sliders', icon: Images },
            { label: 'About Section', href: '/admin/about', icon: Info },
            { label: "Founder's Message", href: '/admin/founder-message', icon: User },
            { label: 'Product Categories', href: '/admin/categories', icon: FolderTree },
            { label: 'Products', href: '/admin/products', icon: Package },
            { label: 'Video Gallery', href: '/admin/videos', icon: Images },
            { label: 'Why Choose Us', href: '/admin/why-choose-us', icon: CheckSquare },
            { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
            { label: 'Clients', href: '/admin/clients', icon: Handshake },
            { label: 'Services', href: '/admin/services', icon: Layers },
            { label: 'Photo Gallery', href: '/admin/photo-gallery', icon: Images },
            { label: 'Careers', href: '/admin/careers', icon: Briefcase },
            { label: 'Pages', href: '/admin/pages', icon: FileText },
            { label: 'Resources (PDF)', href: '/admin/resources', icon: FileText },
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
            { label: 'Social Media', href: '/admin/social-links', icon: Handshake },
            { label: 'Contact Info', href: '/admin/contact-settings', icon: Mail },
            { label: 'Email Settings', href: '/admin/email-settings', icon: Mail },
            { label: 'Site Settings', href: '/admin/settings', icon: Settings },
        ],
    },
];

export default function AdminLayout({ title = 'Dashboard', children }) {
    const { url, props } = usePage();
    const user = props?.auth?.user;
    const notifications = props?.notifications || { unreadCount: 0, recent: [] };
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);
    const navRef = useRef(null);
    const { post } = useForm();

    const allSearchLinks = [
        ...navGroups.flatMap((section) =>
            section.items.map((item) => ({ ...item, section: section.title }))
        ),
        { label: 'Notifications', href: '/admin/notifications', icon: Bell, section: 'Account' },
        { label: 'Profile', href: '/admin/profile', icon: User, section: 'Account' },
        { label: 'Change Password', href: '/admin/change-password', icon: Settings, section: 'Account' },
    ];

    const searchResults = searchQuery.trim()
        ? allSearchLinks.filter((item) =>
              item.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
          )
        : [];

    useEffect(() => {
        if (navRef.current) {
            navRef.current.scrollTop = Number(sessionStorage.getItem('admin_sidebar_scroll') || 0);
        }
    }, [url]);

    const handleLogout = (e) => {
        e.preventDefault();
        post('/admin/logout');
    };

    return (
        <div className="h-screen overflow-hidden flex bg-slate-100 text-slate-900">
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

                <nav
                    ref={navRef}
                    onScroll={() => {
                        if (navRef.current) {
                            sessionStorage.setItem('admin_sidebar_scroll', String(navRef.current.scrollTop));
                        }
                    }}
                    className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
                >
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
            <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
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
                        <div className="relative hidden md:block w-64">
                            <div className="flex items-center bg-slate-100 rounded-lg px-3 py-1.5">
                                <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setSearchOpen(true);
                                    }}
                                    onFocus={() => setSearchOpen(true)}
                                    onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                                    placeholder="Search..."
                                    className="bg-transparent text-sm text-slate-700 placeholder-slate-400 focus:outline-none w-full"
                                />
                            </div>
                            {searchOpen && searchQuery.trim() && (
                                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50 max-h-72 overflow-y-auto">
                                    {searchResults.length > 0 ? (
                                        searchResults.map((item) => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => {
                                                        setSearchQuery('');
                                                        setSearchOpen(false);
                                                    }}
                                                    className="flex items-center justify-between px-3.5 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#F26522] transition-colors"
                                                >
                                                    <span className="flex items-center gap-2.5 font-medium">
                                                        <Icon className="w-4 h-4 text-slate-400" />
                                                        {item.label}
                                                    </span>
                                                    <span className="text-[10px] uppercase tracking-wider text-slate-400">
                                                        {item.section}
                                                    </span>
                                                </Link>
                                            );
                                        })
                                    ) : (
                                        <p className="px-3.5 py-2.5 text-xs text-slate-400 text-center">
                                            No matching pages found.
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    setNotifOpen(!notifOpen);
                                    setProfileOpen(false);
                                }}
                                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                            >
                                <Bell className="w-5 h-5" />
                                {notifications.unreadCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F26522] text-white text-[10px] font-bold flex items-center justify-center">
                                        {notifications.unreadCount}
                                    </span>
                                )}
                            </button>

                            {notifOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-50">
                                    <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#0B2847]">
                                            Notifications ({notifications.unreadCount})
                                        </span>
                                        {notifications.unreadCount > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => router.post('/admin/notifications/mark-all-read', {}, { preserveScroll: true })}
                                                className="text-[11px] font-semibold text-[#F26522] hover:underline cursor-pointer"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                                        {notifications.recent.map((n) => (
                                            <button
                                                key={n.id}
                                                type="button"
                                                onClick={() => {
                                                    setNotifOpen(false);
                                                    router.post(`/admin/notifications/${n.id}/read`);
                                                }}
                                                className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors cursor-pointer ${
                                                    !n.is_read ? 'bg-orange-50/40' : ''
                                                }`}
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <p className="text-xs font-bold text-[#0B2847]">{n.title}</p>
                                                    {!n.is_read && <span className="w-2 h-2 rounded-full bg-[#F26522] shrink-0" />}
                                                </div>
                                                <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">{n.message}</p>
                                            </button>
                                        ))}
                                        {!notifications.recent.length && (
                                            <p className="px-4 py-6 text-center text-xs text-slate-500">
                                                No notifications yet.
                                            </p>
                                        )}
                                    </div>
                                    <Link
                                        href="/admin/notifications"
                                        onClick={() => setNotifOpen(false)}
                                        className="block text-center py-2.5 text-xs font-bold text-[#0B2847] hover:text-[#F26522] bg-slate-50 border-t border-slate-100"
                                    >
                                        View All Notifications
                                    </Link>
                                </div>
                            )}
                        </div>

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
