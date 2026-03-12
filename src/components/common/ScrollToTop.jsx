import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        // Scroll window to top for standard layouts
        window.scrollTo(0, 0);

        // Also handle internal scroll containers if they exist (like in AdminPanel)
        const scrollContainers = document.querySelectorAll('.overflow-y-auto');
        scrollContainers.forEach(container => {
            container.scrollTo(0, 0);
        });
    }, [pathname]);

    return null;
};

export default ScrollToTop;
