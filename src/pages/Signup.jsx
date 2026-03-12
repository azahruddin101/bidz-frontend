import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSignup } from '../api';
import { User, Mail, Lock, ArrowRight, UserPlus, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useNotificationStore } from '../store/notificationStore';

const Signup = () => {
    const navigate = useNavigate();
    const { showModal } = useNotificationStore();
    const { mutate: signup, isPending, error } = useSignup();
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            showModal({
                type: 'error',
                title: 'Password Mismatch',
                message: 'Passwords do not match. Please ensure both fields are identical.'
            });
            return;
        }

        signup(formData, {
            onSuccess: () => {
                showModal({
                    type: 'success',
                    title: 'Account Created',
                    message: 'Welcome to Gem E-Pulse! Your account is ready.',
                    onConfirm: () => navigate('/')
                });
            },
            onError: (err) => {
                showModal({
                    type: 'error',
                    title: 'Signup Failed',
                    message: err?.response?.data?.message || 'Failed to create account. Please check your details.'
                });
            }
        });
    };


    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-base-100 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 -ml-20 -mt-20 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 -mr-20 -mb-20 w-80 h-80 rounded-full bg-red-500/10 blur-3xl pointer-events-none"></div>

            <div className="max-w-md w-full space-y-4 bg-white p-8 rounded-3xl shadow-xl border border-orange-50 relative z-10">
                <div className="flex flex-col items-center text-center">
                    <div className="p-3 bg-orange-50 rounded-full mb-3">
                        <UserPlus className="w-6 h-6 text-orange-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight leading-none">
                        Create an <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Account</span>
                    </h2>
                    <p className="mt-2 text-xs text-gray-500 font-medium">
                        Join us to generate tender documents seamlessly
                    </p>
                </div>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider ml-1">Full Name</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <User className="h-4 w-4 text-orange-400" />
                                </div>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-sm"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider ml-1">Email Address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-orange-400" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-sm"
                                    placeholder="you@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider ml-1">Password</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                        <Lock className="h-4 w-4 text-orange-400" />
                                    </div>
                                    <input
                                        name="password"
                                        type={showPassword ? "text" : "password"}
                                        required
                                        className="w-full pl-10 pr-10 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-sm"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-orange-600"
                                    >
                                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider ml-1">Confirm</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                        <ShieldCheck className="h-4 w-4 text-orange-400" />
                                    </div>
                                    <input
                                        name="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        required
                                        className="w-full pl-10 pr-10 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 outline-none transition-all text-sm"
                                        placeholder="••••••••"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-orange-600"
                                    >
                                        {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="w-full flex justify-center py-3 rounded-xl text-white font-bold bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-md transition-all active:scale-[0.98]"
                        >
                            <span className="flex items-center gap-2">
                                {isPending ? 'Processing...' : 'Sign Up'}
                                {!isPending && <ArrowRight className="w-4 h-4" />}
                            </span>
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-xs text-gray-500">
                            Already have an account? {' '}
                            <Link to="/login" className="text-red-600 font-bold hover:underline">Log in</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
