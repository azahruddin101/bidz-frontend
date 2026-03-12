import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLogin } from '../api';
import { Mail, Lock, ArrowRight, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useNotificationStore } from '../store/notificationStore';

const Login = () => {
    const navigate = useNavigate();
    const { showModal } = useNotificationStore();
    const { mutate: login, isPending, error } = useLogin();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        login(formData, {
            onSuccess: () => {
                navigate('/');
            },
            onError: (err) => {
                showModal({
                    type: 'error',
                    title: 'Login Failed',
                    message: err?.response?.data?.message || 'Invalid email or password. Please try again.'
                });
            }
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-base-100 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-red-500/10 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-orange-500/10 blur-3xl pointer-events-none"></div>

            <div className="max-w-md w-full space-y-4 bg-white p-8 rounded-3xl shadow-xl border border-red-50 relative z-10">
                <div className="flex flex-col items-center text-center">
                    <div className="p-3 bg-red-50 rounded-full mb-3">
                        <ShieldCheck className="w-6 h-6 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight leading-none">
                        Welcome <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Back</span>
                    </h2>
                    <p className="mt-2 text-xs text-gray-500 font-medium">
                        Sign in to access your dashboard
                    </p>
                </div>

                <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider ml-1">Email address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Mail className="h-4 w-4 text-red-400" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all text-sm"
                                    placeholder="you@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between px-1">
                                <label className="text-[11px] font-bold text-gray-600 uppercase tracking-wider">Password</label>
                                <a href="#" className="text-[10px] font-bold text-orange-600 hover:text-red-600 transition-colors uppercase tracking-tight">Forgot?</a>
                            </div>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <Lock className="h-4 w-4 text-red-400" />
                                </div>
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    className="w-full pl-10 pr-12 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500/10 focus:border-red-500 outline-none transition-all text-sm"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-red-500 transition-colors"
                                >
                                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                </button>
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
                                {isPending ? 'Authenticating...' : 'Sign In'}
                                {!isPending && <ArrowRight className="w-4 h-4" />}
                            </span>
                        </button>
                    </div>

                    <div className="text-center">
                        <p className="text-xs text-gray-500">
                            Don't have an account? {' '}
                            <Link to="/signup" className="text-red-600 font-bold hover:underline">Sign up</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
