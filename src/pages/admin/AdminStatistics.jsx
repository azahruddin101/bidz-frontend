import React from 'react';
import { useAdminStatistics } from '../../api/admin';
import {
    Users,
    DollarSign,
    CreditCard,
    TrendingUp,
    BarChart3,
    PieChart,
    Loader2,
    ArrowUpRight,
    Zap
} from 'lucide-react';

const AdminStatistics = () => {
    const { data: stats, isLoading } = useAdminStatistics();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="animate-spin text-orange-500" size={32} />
            </div>
        );
    }

    const overall = stats?.overall || {};
    const byPlan = stats?.byPlan || {};
    const planEntries = Object.entries(byPlan);

    // Calculate totals for the charts
    const totalSubs = planEntries.reduce((sum, [_, s]) => sum + (s.totalSubscriptions || 0), 0);
    const totalActive = planEntries.reduce((sum, [_, s]) => sum + (s.active || 0), 0);

    const planColors = {
        go: { primary: '#10b981', bg: 'bg-emerald-500', light: 'bg-emerald-100', text: 'text-emerald-700' },
        plus: { primary: '#3b82f6', bg: 'bg-blue-500', light: 'bg-blue-100', text: 'text-blue-700' },
        pro: { primary: '#8b5cf6', bg: 'bg-purple-500', light: 'bg-purple-100', text: 'text-purple-700' },
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Statistics & Analytics</h1>
                <p className="text-sm text-gray-400 mt-1">Comprehensive overview of subscriptions and revenue</p>
            </div>

            {/* Overall Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-transparent rounded-bl-full" />
                    <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20 transition-transform group-hover:scale-110">
                            <Users size={22} className="text-white" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 tracking-tight">{overall.totalActiveUsers || 0}</p>
                        <p className="text-xs font-medium text-gray-400 mt-1">Active Subscribers</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-500/5 to-transparent rounded-bl-full" />
                    <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-green-500/20 transition-transform group-hover:scale-110">
                            <DollarSign size={22} className="text-white" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 tracking-tight">₹{(overall.totalRevenue || 0).toLocaleString()}</p>
                        <p className="text-xs font-medium text-gray-400 mt-1">Total Revenue</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-500/5 to-transparent rounded-bl-full" />
                    <div className="relative">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/20 transition-transform group-hover:scale-110">
                            <CreditCard size={22} className="text-white" />
                        </div>
                        <p className="text-3xl font-bold text-gray-900 tracking-tight">{overall.totalPayments || 0}</p>
                        <p className="text-xs font-medium text-gray-400 mt-1">Total Payments</p>
                    </div>
                </div>
            </div>

            {/* Revenue Distribution */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue by Plan */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <BarChart3 size={18} className="text-orange-500" />
                        <h2 className="font-bold text-gray-900 text-base">Revenue by Plan</h2>
                    </div>
                    <div className="space-y-5">
                        {planEntries.map(([key, plan]) => {
                            const color = planColors[key] || planColors.go;
                            const revenuePercent = overall.totalRevenue
                                ? ((plan.totalRevenue / overall.totalRevenue) * 100).toFixed(1)
                                : 0;
                            return (
                                <div key={key} className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-3 h-3 rounded-full ${color.bg}`} />
                                            <span className="text-sm font-semibold text-gray-700">{plan.planName}</span>
                                        </div>
                                        <span className="text-sm font-bold text-gray-900">₹{(plan.totalRevenue || 0).toLocaleString()}</span>
                                    </div>
                                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${color.bg} transition-all duration-500`}
                                            style={{ width: `${revenuePercent}%` }}
                                        />
                                    </div>
                                    <p className="text-[10px] text-gray-400 font-medium">{revenuePercent}% of total revenue</p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Subscription Distribution */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <PieChart size={18} className="text-orange-500" />
                        <h2 className="font-bold text-gray-900 text-base">Subscription Distribution</h2>
                    </div>

                    {/* Visual Donut-Style Chart */}
                    <div className="flex items-center justify-center mb-6">
                        <div className="relative w-40 h-40">
                            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                                {(() => {
                                    let offset = 0;
                                    return planEntries.map(([key, plan]) => {
                                        const color = planColors[key] || planColors.go;
                                        const percent = totalSubs > 0 ? (plan.totalSubscriptions / totalSubs) * 100 : 0;
                                        const dashArray = `${percent * 2.51327} ${251.327}`;
                                        const currentOffset = offset;
                                        offset += percent * 2.51327;
                                        return (
                                            <circle
                                                key={key}
                                                cx="50"
                                                cy="50"
                                                r="40"
                                                fill="transparent"
                                                stroke={color.primary}
                                                strokeWidth="12"
                                                strokeDasharray={dashArray}
                                                strokeDashoffset={-currentOffset}
                                                strokeLinecap="round"
                                                className="transition-all duration-700"
                                            />
                                        );
                                    });
                                })()}
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <p className="text-2xl font-bold text-gray-900">{totalSubs}</p>
                                <p className="text-[10px] text-gray-400 font-medium">Total</p>
                            </div>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="space-y-3">
                        {planEntries.map(([key, plan]) => {
                            const color = planColors[key] || planColors.go;
                            const percent = totalSubs > 0 ? ((plan.totalSubscriptions / totalSubs) * 100).toFixed(1) : 0;
                            return (
                                <div key={key} className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-3 h-3 rounded-full ${color.bg}`} />
                                        <span className="text-xs font-semibold text-gray-600">{plan.planName}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-400">{percent}%</span>
                                        <span className="text-xs font-bold text-gray-900">{plan.totalSubscriptions}</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Detailed Plan Stats */}
            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-4">Detailed Plan Statistics</h2>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-gray-100 bg-gray-50/50">
                                    <th className="text-left px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Plan</th>
                                    <th className="text-center px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Price</th>
                                    <th className="text-center px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Active</th>
                                    <th className="text-center px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Expired</th>
                                    <th className="text-center px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Cancelled</th>
                                    <th className="text-center px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Total</th>
                                    <th className="text-right px-5 py-3.5 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {planEntries.map(([key, plan]) => {
                                    const color = planColors[key] || planColors.go;
                                    return (
                                        <tr key={key} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2.5 h-8 rounded-full ${color.bg}`} />
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-xs">{plan.planName}</p>
                                                        <p className="text-[10px] text-gray-400 uppercase">{key}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 text-center">
                                                <span className="text-sm font-bold text-gray-900">₹{plan.price}</span>
                                            </td>
                                            <td className="px-5 py-4 text-center">
                                                <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                                                    {plan.active}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 text-center hidden sm:table-cell">
                                                <span className="text-xs font-semibold text-gray-500">{plan.expired}</span>
                                            </td>
                                            <td className="px-5 py-4 text-center hidden sm:table-cell">
                                                <span className="text-xs font-semibold text-red-500">{plan.cancelled}</span>
                                            </td>
                                            <td className="px-5 py-4 text-center">
                                                <span className="text-xs font-bold text-gray-900">{plan.totalSubscriptions}</span>
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <span className="text-sm font-bold text-gray-900">₹{(plan.totalRevenue || 0).toLocaleString()}</span>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {planEntries.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-5 py-12 text-center text-gray-400 text-sm">No statistics available</td>
                                    </tr>
                                )}
                            </tbody>
                            {planEntries.length > 0 && (
                                <tfoot>
                                    <tr className="bg-gray-50/80 border-t-2 border-gray-200">
                                        <td className="px-5 py-4 font-bold text-gray-700 text-xs">TOTAL</td>
                                        <td className="px-5 py-4 text-center text-xs font-bold text-gray-400">—</td>
                                        <td className="px-5 py-4 text-center">
                                            <span className="text-xs font-bold text-green-700">{totalActive}</span>
                                        </td>
                                        <td className="px-5 py-4 text-center hidden sm:table-cell">
                                            <span className="text-xs font-bold text-gray-500">
                                                {planEntries.reduce((sum, [_, s]) => sum + (s.expired || 0), 0)}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-center hidden sm:table-cell">
                                            <span className="text-xs font-bold text-red-500">
                                                {planEntries.reduce((sum, [_, s]) => sum + (s.cancelled || 0), 0)}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-center">
                                            <span className="text-xs font-bold text-gray-900">{totalSubs}</span>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <span className="text-sm font-bold text-gray-900">₹{(overall.totalRevenue || 0).toLocaleString()}</span>
                                        </td>
                                    </tr>
                                </tfoot>
                            )}
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminStatistics;
