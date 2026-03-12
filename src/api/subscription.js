import api from './client';

export const getPlans = async () => {
    const response = await api.get('/subscriptions/plans');
    return response.data;
};

export const getCurrentSubscription = async () => {
    const response = await api.get('/subscriptions/current');
    return response.data;
};

export const getDownloadQuota = async () => {
    const response = await api.get('/subscriptions/quota');
    return response.data;
};

export const createOrder = async (planId) => {
    const response = await api.post('/payments/create-order', { planId });
    return response.data;
};

export const verifyPayment = async (paymentData) => {
    const response = await api.post('/payments/verify', paymentData);
    return response.data;
};
