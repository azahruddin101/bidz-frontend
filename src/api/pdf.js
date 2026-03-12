import { useMutation } from '@tanstack/react-query';
import api from './client.js';

export const usePreviewPDF = () => {
    return useMutation({
        mutationFn: async (formData) => {
            const { data } = await api.post('/pdf/generate-document-preview', formData, {
                responseType: 'blob', // Important: PDF is returned as a binary stream
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return data;
        },
    });
};

export const useGeneratePDF = () => {
    return useMutation({
        mutationFn: async (formData) => {
            const { data } = await api.post('/pdf/generate-document', formData, {
                responseType: 'blob', // Important: PDF is returned as a binary stream
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return data;
        },
    });
};
