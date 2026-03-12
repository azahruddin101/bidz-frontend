import { useQuery } from '@tanstack/react-query';
import api from './client.js';

export const useUsers = (filters = {}) => {
    return useQuery({
        queryKey: ['users', filters],
        queryFn: async () => {
            const { data } = await api.get('/users', { params: filters });
            return data.data;
        },
    });
};
