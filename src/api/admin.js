import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from './client.js';

// ─── User Management ────────────────────────────────────────────────────────────

export const useAdminUsers = (filters = {}) => {
    return useQuery({
        queryKey: ['admin-users', filters],
        queryFn: async () => {
            const { data } = await api.get('/users', { params: filters });
            return data.data;
        },
    });
};

export const useDeleteUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ userId, reason }) => {
            const { data } = await api.delete(`/users/${userId}`, { data: { reason } });
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            queryClient.invalidateQueries({ queryKey: ['deleted-users'] });
        },
    });
};

export const useDisableUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (userId) => {
            const { data } = await api.patch(`/users/${userId}/disable`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
        },
    });
};

export const useEnableUser = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (userId) => {
            const { data } = await api.patch(`/users/${userId}/enable`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
        },
    });
};

export const useDeletedUsers = (filters = {}) => {
    return useQuery({
        queryKey: ['deleted-users', filters],
        queryFn: async () => {
            const { data } = await api.get('/users/deleted', { params: filters });
            return data.data;
        },
    });
};

// ─── Subscription Plan Management ────────────────────────────────────────────────

export const useAdminPlans = (filters = {}) => {
    return useQuery({
        queryKey: ['admin-plans', filters],
        queryFn: async () => {
            const { data } = await api.get('/admin/plans', { params: filters });
            return data.data;
        },
    });
};

export const useCreatePlan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (planData) => {
            const { data } = await api.post('/admin/plans', planData);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-plans'] });
        },
    });
};

export const usePlanDetails = (planId) => {
    return useQuery({
        queryKey: ['admin-plan', planId],
        queryFn: async () => {
            const { data } = await api.get(`/admin/plans/${planId}`);
            return data.data;
        },
        enabled: !!planId,
    });
};

export const useUpdatePlan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ planId, ...planData }) => {
            const { data } = await api.put(`/admin/plans/${planId}`, planData);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-plans'] });
            queryClient.invalidateQueries({ queryKey: ['admin-plan'] });
        },
    });
};

export const useDeletePlan = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (planId) => {
            const { data } = await api.delete(`/admin/plans/${planId}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-plans'] });
        },
    });
};

// ─── Subscription Management ─────────────────────────────────────────────────────

export const useManageSubscription = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async ({ userId, action, daysToAdd, reason }) => {
            const body = { action };
            if (action === 'extend') body.daysToAdd = daysToAdd;
            if (action === 'cancel') body.reason = reason;
            const { data } = await api.put(`/admin/subscriptions/${userId}`, body);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-users'] });
            queryClient.invalidateQueries({ queryKey: ['admin-statistics'] });
        },
    });
};

// ─── Statistics ──────────────────────────────────────────────────────────────────

export const useAdminStatistics = () => {
    return useQuery({
        queryKey: ['admin-statistics'],
        queryFn: async () => {
            const { data } = await api.get('/admin/statistics');
            return data.data;
        },
    });
};
