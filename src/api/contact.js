import { useQuery, useMutation } from '@tanstack/react-query';
import client from './client';
import { queryClient } from './queryClient';

// Public API
export const useSubmitContact = () => {
    return useMutation({
        mutationFn: async (formData) => {
            const { data } = await client.post('/contact/submit', formData);
            return data;
        },
    });
};

// Admin APIs
export const useAdminContactSubmissions = (filters = {}) => {
    return useQuery({
        queryKey: ['adminContactSubmissions', filters],
        queryFn: async () => {
            const params = new URLSearchParams(filters).toString();
            const { data } = await client.get(`/contact/admin/submissions?${params}`);
            return data;
        },
        keepPreviousData: true,
    });
};

export const useAdminContactDetails = (id) => {
    return useQuery({
        queryKey: ['adminContactDetails', id],
        queryFn: async () => {
            const { data } = await client.get(`/contact/admin/submissions/${id}`);
            return data;
        },
        enabled: !!id,
        onSuccess: () => {
            // Invalidate the list since viewing the contact marks it as read
            queryClient.invalidateQueries(['adminContactSubmissions']);
        }
    });
};

export const useUpdateContactStatus = () => {
    return useMutation({
        mutationFn: async ({ id, status }) => {
            const { data } = await client.patch(`/contact/admin/submissions/${id}/status`, { status });
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['adminContactSubmissions']);
            queryClient.invalidateQueries(['adminContactDetails']);
        },
    });
};

export const useDeleteContact = () => {
    return useMutation({
        mutationFn: async (id) => {
            const { data } = await client.delete(`/contact/admin/submissions/${id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['adminContactSubmissions']);
        },
    });
};

export const useAdminContactStats = (days = 30) => {
    return useQuery({
        queryKey: ['adminContactStats', days],
        queryFn: async () => {
            const { data } = await client.get(`/contact/admin/stats?days=${days}`);
            return data;
        },
    });
};
