import { create } from 'zustand';

export const useNotificationStore = create((set) => ({
    isOpen: false,
    type: 'info', // 'success', 'error', 'info', 'warning'
    title: '',
    message: '',
    onConfirm: null,

    showModal: ({ title, message, type = 'info', onConfirm = null }) => set({
        isOpen: true,
        title,
        message,
        type,
        onConfirm
    }),

    closeModal: () => set({ isOpen: false })
}));
