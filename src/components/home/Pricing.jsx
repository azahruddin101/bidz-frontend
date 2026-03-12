import React, { useRef } from 'react';
import { Check, Zap, Rocket, ShieldCheck } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getPlans, createOrder, verifyPayment } from '../../api/subscription';
import { useAuthStore } from '../../store/authStore';
import { useNotificationStore } from '../../store/notificationStore';
import { useNavigate } from 'react-router-dom';
import { PricingSkeleton } from '../../SkeletonLoader';


const Pricing = () => {
    const { user, accessToken } = useAuthStore();
    const { showModal } = useNotificationStore();
    const navigate = useNavigate();
    const pricingRef = useRef(null);

    const { data: plansResponse, isLoading, error } = useQuery({
        queryKey: ['plans'],
        queryFn: getPlans
    });

    const plans = plansResponse?.data || [];

    const handleSubscribe = async (plan) => {
        if (!accessToken) {
            navigate('/login');
            return;
        }

        try {
            const order = await createOrder(plan._id);

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_SNr207dti1HgYn',
                amount: order.data.amount * 100,
                currency: order.data.currency,
                name: 'Gem E-Pulse',
                description: `Subscription for ${order.data.planName}`,
                order_id: order.data.orderId,
                handler: async (response) => {
                    try {
                        const verification = await verifyPayment({
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature
                        });

                        if (verification.success) {
                            showModal({
                                title: 'Payment Success!',
                                message: 'Your subscription has been activated successfully. You can now start generating documents.',
                                type: 'success',
                                onConfirm: () => navigate('/tools')
                            });
                        }
                    } catch (err) {
                        console.error('Payment verification failed', err);
                        showModal({
                            title: 'Order Error',
                            message: 'Payment verification failed. Please contact support.',
                            type: 'error'
                        });
                    }
                },
                prefill: {
                    name: user?.name || '',
                    email: user?.email || '',
                },
                theme: {
                    color: "#EF4444"
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.open();
        } catch (err) {
            console.error('Failed to create order', err);
            showModal({
                title: 'Order Failed',
                message: 'Failed to initiate payment. Please try again.',
                type: 'error'
            });
        }
    };

    if (isLoading) return <PricingSkeleton />;

    return (
        <section id="pricing" className="py-24 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                        Choose Your <span className="text-red-500">Plan</span>
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Select the perfect plan for your procurement needs.
                        Digital transformation for your tendering process.
                    </p>
                    <div className="mt-2 text-xs text-gray-400">Total Plans found: {plans.length}</div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.length > 0 ? (
                        plans.map((plan) => (
                            <div
                                key={plan._id}
                                className="flex flex-col p-8 rounded-3xl bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 shadow-xl"
                            >
                                <div className="mb-8">
                                    <div className="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center mb-4">
                                        <Zap size={24} />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2 capitalize text-gray-900 dark:text-white">{plan.displayName}</h3>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-4xl font-bold text-gray-900 dark:text-white">₹{plan.price}</span>
                                        <span className="text-gray-500">/{plan.durationDays} days</span>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-8 flex-grow">
                                    {plan.features?.map((feature, idx) => (
                                        <div key={idx} className="flex items-start gap-3">
                                            <Check size={18} className="text-green-500 mt-1 flex-shrink-0" />
                                            <span className="text-gray-600 dark:text-gray-400 text-sm leading-tight">{feature}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handleSubscribe(plan)}
                                    className="w-full py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-lg shadow-red-500/20 hover:shadow-xl hover:shadow-red-500/30 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {user?.currentSubscription?.planId === plan._id ? 'Active Plan' : 'Get Started'}
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl">
                            <p className="text-gray-500">No active plans found. Please seed the database.</p>
                        </div>
                    )}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-400 flex items-center justify-center gap-2 text-sm">
                        <ShieldCheck className="text-red-500" size={18} />
                        Payments secured by Razorpay
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
