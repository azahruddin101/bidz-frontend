import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LogOut, Mail, Calendar, ShieldCheck,
    LayoutDashboard, ChevronDown, X, Menu
} from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useNotificationStore } from '../../store/notificationStore';

/* ── tiny hook: is scrolled past the fold? ── */
const useScrolled = () => {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return scrolled;
};

const Navbar = () => {
    const { user, accessToken, logout } = useAuthStore();
    const { showModal } = useNotificationStore();
    const navigate = useNavigate();
    const location = useLocation();
    const scrolled = useScrolled();
    const [mobileOpen, setMobileOpen] = useState(false);

    // Close mobile menu on route change
    useEffect(() => { setMobileOpen(false); }, [location.pathname]);

    useEffect(() => {
        if (!location.hash) {
            return;
        }

        const targetId = location.hash.slice(1);
        const timeoutId = window.setTimeout(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [location.hash]);

    const isSubscribed = user?.currentSubscription?.status === 'active';
    const isActive = (path) => location.pathname === path;
    const isHashActive = (hash) => location.pathname === '/' && location.hash === hash;

    const handleLogout = () => {
        showModal({
            type: 'warning',
            title: 'Log Out',
            message: 'Are you sure you want to log out of your account?',
            onConfirm: () => { logout(); navigate('/'); }
        });
    };

    const scrollToSection = (sectionId) => {
        setMobileOpen(false);
        if (window.location.pathname !== '/') {
            navigate(`/#${sectionId}`);
        } else {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    /* ── shared active-link class ── */
    const navLinkCls = (active) =>
        `px-4 py-2 rounded-full text-[14px] font-semibold transition-all duration-200 ${active
            ? 'bg-white text-red-600 shadow-sm shadow-gray-200/80'
            : 'text-gray-600 hover:text-gray-900 hover:bg-white/75'}`;

    return (
        <>
            {/* ── Main Bar ── */}
            <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-4 lg:px-6">
                <div className={`max-w-7xl mx-auto h-16 px-4 sm:px-5 lg:px-6 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-4 ${scrolled
                    ? 'bg-white/95 backdrop-blur-xl border-gray-200 shadow-lg shadow-gray-200/60'
                    : 'bg-white/88 backdrop-blur-lg border-gray-200/80 shadow-md shadow-gray-200/40'}`}>

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 shrink-0 select-none">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-sm shadow-orange-200/70">
                            <span className="text-white font-black text-xs leading-none">G</span>
                        </div>
                        <span className="text-xl font-black tracking-tight leading-none">
                            <span className="text-red-600">Gem</span>
                            <span className="text-orange-500">E-Pulse</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50/85 p-1.5">
                        <Link to="/" className={navLinkCls(isActive('/'))}>Home</Link>
                        <Link to="/tools" className={navLinkCls(isActive('/tools'))}>Tools</Link>
                        <button onClick={() => scrollToSection('pricing')} className={navLinkCls(isHashActive('#pricing'))}>Pricing</button>
                        <button onClick={() => scrollToSection('about')} className={navLinkCls(isHashActive('#about'))}>About Us</button>
                        <button onClick={() => scrollToSection('contact')} className={navLinkCls(isHashActive('#contact'))}>Contact</button>
                    </nav>

                    {/* Right side actions */}
                    <div className="flex items-center gap-2">
                        {!accessToken ? (
                            <>
                                <Link to="/login"
                                    className="hidden sm:inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
                                    Login
                                </Link>
                                <button onClick={() => scrollToSection('pricing')}
                                    className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-md shadow-orange-200/70 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                                    Pay Now
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center gap-2">
                                {!isSubscribed && (
                                    <button onClick={() => scrollToSection('pricing')}
                                        className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-md shadow-orange-200/70 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5">
                                        Pay Now
                                    </button>
                                )}

                                {/* User dropdown */}
                                <div className="relative group">
                                    <button className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-xl hover:bg-orange-50 border border-transparent hover:border-orange-200 transition-all duration-200">
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-sm">
                                            <span className="text-white font-bold text-sm leading-none">
                                                {(user?.name || 'U')[0].toUpperCase()}
                                            </span>
                                        </div>
                                        <span className="hidden md:block text-sm font-semibold text-gray-800 max-w-[100px] truncate">
                                            {user?.name?.split(' ')[0] || 'User'}
                                        </span>
                                        <ChevronDown size={13} className="text-gray-400 transition-transform duration-200 group-hover:rotate-180" />
                                    </button>

                                    {/* Dropdown panel */}
                                    <div className="absolute top-full right-0 pt-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-200 translate-y-1 group-hover:translate-y-0 min-w-[220px]">
                                        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                                            {/* Header */}
                                            <div className="px-4 py-3 bg-gradient-to-br from-orange-50 to-red-50 border-b border-orange-100">
                                                <p className="text-sm font-bold text-gray-900 truncate">{user?.name || 'User'}</p>
                                                <div className="flex items-center gap-1.5 mt-0.5">
                                                    <Mail size={10} className="text-gray-400 shrink-0" />
                                                    <p className="text-[11px] text-gray-500 truncate">{user?.email}</p>
                                                </div>
                                            </div>

                                            {/* Subscription status */}
                                            <div className="px-3 py-2.5 border-b border-gray-50">
                                                {isSubscribed ? (
                                                    <div className="flex items-start justify-between gap-2 px-2 py-2 rounded-xl bg-green-50 border border-green-100">
                                                        <div>
                                                            <div className="flex items-center gap-1 text-[11px] font-bold text-green-700">
                                                                <ShieldCheck size={11} />
                                                                {user?.currentSubscription?.planName || 'Active Plan'}
                                                            </div>
                                                            <div className="flex items-center gap-1 text-[10px] text-green-600/80 mt-0.5">
                                                                <Calendar size={9} />
                                                                Exp: {user?.currentSubscription?.expiryDate
                                                                    ? new Date(user.currentSubscription.expiryDate).toLocaleDateString()
                                                                    : 'N/A'}
                                                            </div>
                                                        </div>
                                                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-green-500 text-white tracking-wide">LIVE</span>
                                                    </div>
                                                ) : (
                                                    <div className="px-2 py-2 rounded-xl bg-orange-50 border border-orange-100 text-center space-y-1.5">
                                                        <p className="text-[11px] font-bold text-orange-700">No Active Plan</p>
                                                        <button onClick={() => scrollToSection('pricing')}
                                                            className="w-full text-[11px] font-bold text-white bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 rounded-lg py-1.5 transition-all">
                                                            Upgrade Now
                                                        </button>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Links */}
                                            <div className="px-2 py-1.5 space-y-0.5">
                                                {user?.role === 'admin' && (
                                                    <Link to="/admin"
                                                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold text-orange-600 hover:bg-orange-50 transition-colors">
                                                        <LayoutDashboard size={13} />
                                                        Admin Dashboard
                                                    </Link>
                                                )}
                                                <button onClick={handleLogout}
                                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-semibold text-red-500 hover:bg-red-50 transition-colors text-left">
                                                    <LogOut size={13} />
                                                    Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Mobile hamburger */}
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="lg:hidden p-2.5 rounded-xl hover:bg-gray-100 transition-colors border border-gray-200"
                            aria-label="Open menu">
                            <Menu size={20} className="text-gray-700" />
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Mobile Drawer ── */}
            {/* Backdrop */}
            <div onClick={() => setMobileOpen(false)}
                className={`lg:hidden fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} />

            {/* Slide-in panel */}
            <div className={`lg:hidden fixed top-0 left-0 bottom-0 z-[70] w-72 bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                {/* Drawer header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                    <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center">
                            <span className="text-white font-black text-xs">G</span>
                        </div>
                        <span className="text-lg font-black">
                            <span className="text-red-600">Gem</span>
                            <span className="text-orange-500">E-Pulse</span>
                        </span>
                    </Link>
                    <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-xl hover:bg-gray-100 transition-colors">
                        <X size={18} className="text-gray-600" />
                    </button>
                </div>

                {/* Drawer links */}
                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
                    <Link to="/" onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive('/') ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                        Home
                    </Link>

                    <Link to="/tools" onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${isActive('/tools') ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                        Tools
                    </Link>
                    <button onClick={() => scrollToSection('pricing')} className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                        Pricing
                    </button>
                    <button onClick={() => scrollToSection('about')} className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                        About Us
                    </button>
                    <button onClick={() => scrollToSection('contact')} className="w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                        Contact
                    </button>
                </nav>

                {/* Drawer footer CTA */}
                <div className="px-4 pb-6 pt-3 border-t border-gray-100 space-y-2">
                    {!accessToken ? (
                        <>
                            <Link to="/login" onClick={() => setMobileOpen(false)}
                                className="block w-full text-center py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                                Login
                            </Link>
                            <button onClick={() => scrollToSection('pricing')}
                                className="block w-full text-center py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-sm transition-all">
                                Pay Now
                            </button>
                        </>
                    ) : (
                        <div className="space-y-2">
                            {!isSubscribed && (
                                <button onClick={() => scrollToSection('pricing')}
                                    className="w-full py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-sm transition-all">
                                    Upgrade Plan
                                </button>
                            )}
                            <button onClick={handleLogout}
                                className="w-full py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 border border-red-100 transition-colors">
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Navbar;
