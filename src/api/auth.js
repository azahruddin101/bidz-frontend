import { useMutation } from '@tanstack/react-query';
import api from './client.js';
import { useAuthStore } from '../store/authStore.js';

export const useLogin = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: async (credentials) => {
            const { data } = await api.post('/auth/login', credentials);
            return data.data;
        },
        onSuccess: (data) => {
            if (data && data.user && data.accessToken) {
                // Correctly map the new response structure
                const userWithSubscription = {
                    ...data.user,
                    currentSubscription: {
                        status: data.subscription?.isSubscribed ? 'active' : 'inactive',
                        planName: data.subscription?.subscriptionName,
                        expiryDate: data.subscription?.expiresAt
                    }
                };
                setAuth(userWithSubscription, data.accessToken);
            }
        },
    });
};

export const useSignup = () => {
    const setAuth = useAuthStore((state) => state.setAuth);

    return useMutation({
        mutationFn: async (credentials) => {
            const { data } = await api.post('/auth/register', credentials);
            return data.data;
        },
        onSuccess: (data) => {
            if (data && data.user && data.accessToken) {
                const userWithSubscription = {
                    ...data.user,
                    currentSubscription: {
                        status: data.subscription?.isSubscribed ? 'active' : 'inactive',
                        planName: data.subscription?.subscriptionName,
                        expiryDate: data.subscription?.expiresAt
                    }
                };
                setAuth(userWithSubscription, data.accessToken);
            }
        },
    });
};

