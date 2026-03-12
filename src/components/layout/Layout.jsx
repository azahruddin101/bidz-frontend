import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import NotificationModal from '../common/NotificationModal';
import { useThemeStore } from '../../store/themeStore';

const Layout = () => {
    const { initTheme } = useThemeStore();

    React.useEffect(() => {
        initTheme();
    }, [initTheme]);

    return (
        <div className="flex flex-col min-h-screen bg-base-100 text-base-content transition-colors duration-200">
            <Navbar />
            <main className="flex-grow pt-0">
                <Outlet />
            </main>
            <Footer />
            <NotificationModal />
        </div>
    );
};

export default Layout;
