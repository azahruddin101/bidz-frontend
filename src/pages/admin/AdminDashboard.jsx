import React from 'react';
import { useAdminStatistics, useAdminUsers } from '../../api/admin';
import {
    Users,
    DollarSign,
    CreditCard,
    TrendingUp,
    ArrowUpRight,
    Loader2
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, subtext, gradient, iconBg }) => (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100/50 transition-all duration-300 group">
        <div className="flex items-start justify-between mb-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBg} transition-transform group-hover:scale-110`}>
                <Icon size={20} className="text-white" />
            </div>
            <ArrowUpRight size={16} className="text-gray-300 group-hover:text-orange-400 transition-colors" />
        </div>
        <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}</p>
        <p className="text-xs font-medium text-gray-400 mt-1">{label}</p>
        {subtext && <p className="text-[10px] text-green-500 font-semibold mt-2">{subtext}</p>}
    </div>
);

const PlanCard = ({ name, stats }) => {
    const colors = {
        go: { bg: 'from-emerald-500 to-teal-600', badge: 'bg-emerald-100 text-emerald-700' },
        plus: { bg: 'from-blue-500 to-indigo-600', badge: 'bg-blue-100 text-blue-700' },
        pro: { bg: 'from-purple-500 to-pink-600', badge: 'bg-purple-100 text-purple-700' },
    };
    const color = colors[name] || colors.go;

    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className={`h-1.5 bg-gradient-to-r ${color.bg}`} />
            <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 text-sm">{stats.planName}</h3>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${color.badge}`}>
                        ₹{stats.price}
                    </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-2.5 rounded-xl bg-gray-50">
                        <p className="text-lg font-bold text-gray-900">{stats.active}</p>
                        <p className="text-[10px] text-gray-400 font-medium">Active</p>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-gray-50">
                        <p className="text-lg font-bold text-gray-900">{stats.expired}</p>
                        <p className="text-[10px] text-gray-400 font-medium">Expired</p>
                    </div>
                    <div className="text-center p-2.5 rounded-xl bg-gray-50">
                        <p className="text-lg font-bold text-gray-900">{stats.cancelled}</p>
                        <p className="text-[10px] text-gray-400 font-medium">Cancelled</p>
                    </div>
                </div>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-50">
                    <span className="text-[11px] text-gray-400 font-medium">Revenue</span>
                    <span className="text-sm font-bold text-gray-900">₹{stats.totalRevenue?.toLocaleString()}</span>
                </div>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    const { data: stats, isLoading: statsLoading } = useAdminStatistics();
    const { data: usersData, isLoading: usersLoading } = useAdminUsers({ limit: 5 });

    if (statsLoading || usersLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="animate-spin text-orange-500" size={32} />
            </div>
        );
    }

    const overall = stats?.overall || {};
    const byPlan = stats?.byPlan || {};

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
                <p className="text-sm text-gray-400 mt-1">Overview of your platform metrics</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon={Users}
                    label="Active Subscribers"
                    value={overall.totalActiveUsers || 0}
                    iconBg="bg-gradient-to-br from-blue-500 to-indigo-600"
                />
                <StatCard
                    icon={DollarSign}
                    label="Total Revenue"
                    value={`₹${(overall.totalRevenue || 0).toLocaleString()}`}
                    iconBg="bg-gradient-to-br from-green-500 to-emerald-600"
                />
                <StatCard
                    icon={CreditCard}
                    label="Total Payments"
                    value={overall.totalPayments || 0}
                    iconBg="bg-gradient-to-br from-orange-500 to-red-500"
                />
                <StatCard
                    icon={TrendingUp}
                    label="Total Plans"
                    value={Object.keys(byPlan).length}
                    iconBg="bg-gradient-to-br from-purple-500 to-pink-500"
                />
            </div>

            {/* Plan Breakdown */}
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">Plan Performance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(byPlan).map(([key, value]) => (
                        <PlanCard key={key} name={key} stats={value} />
                    ))}
                </div>
            </div>

            {/* Recent Users */}
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Users</h2>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50/50">
                                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">User</th>
                                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Role</th>
                                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usersData?.users?.slice(0, 5).map((user) => (
                                    <tr key={user._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                                    {user.name?.charAt(0)?.toUpperCase()}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="font-semibold text-gray-900 text-xs truncate">{user.name}</p>
                                                    <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-3.5 hidden sm:table-cell">
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5">
                                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${user.isActive ? 'bg-green-500' : 'bg-red-500'}`} />
                                                {user.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3.5 text-xs text-gray-400 hidden md:table-cell">
                                            {new Date(user.createdAt).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                                {(!usersData?.users || usersData.users.length === 0) && (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-8 text-center text-gray-400 text-sm">No users found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
