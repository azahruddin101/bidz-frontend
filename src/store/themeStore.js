import { create } from 'zustand';

export const useThemeStore = create((set) => ({
    theme: 'light',
    toggleTheme: () => { }, // Disabled as per requirement
    initTheme: () => {
        document.documentElement.setAttribute('data-theme', 'light');
    }
}));

