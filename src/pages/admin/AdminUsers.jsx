import React, { useState } from 'react';
import {
    useAdminUsers,
    useDeleteUser,
    useDisableUser,
    useEnableUser,
    useDeletedUsers,
    useManageSubscription
} from '../../api/admin';
import { useNotificationStore } from '../../store/notificationStore';
import {
    Search,
    UserX,
    UserCheck,
    Trash2,
    ChevronLeft,
    ChevronRight,
    Loader2,
    Filter,
    X,
    Clock,
    CalendarPlus,
    Ban,
    Archive
} from 'lucide-react';

const AdminUsers = () => {
    const [activeTab, setActiveTab] = useState('active'); // 'active' or 'deleted'
    const [filters, setFilters] = useState({ status: '', role: '', search: '', page: 1, limit: 10 });
    const [deletedFilters, setDeletedFilters] = useState({ search: '', role: '', page: 1, limit: 10 });
    const [deleteModal, setDeleteModal] = useState({ open: false, userId: null, reason: '' });
    const [subscriptionModal, setSubscriptionModal] = useState({ open: false, userId: null, userName: '', action: 'extend', daysToAdd: 30, reason: '' });

    const { showModal } = useNotificationStore();

    const { data: usersData, isLoading } = useAdminUsers(filters);
    const { data: deletedData, isLoading: deletedLoading } = useDeletedUsers(deletedFilters);
    const deleteUser = useDeleteUser();
    const disableUser = useDisableUser();
    const enableUser = useEnableUser();
    const manageSubscription = useManageSubscription();

    const handleDisable = (userId, userName) => {
        showModal({
            type: 'warning',
            title: 'Disable User',
            message: `Are you sure you want to disable "${userName}"? They won't be able to log in.`,
            onConfirm: () => {
                disableUser.mutate(userId, {
                    onSuccess: () => showModal({ type: 'success', title: 'User Disabled', message: `${userName} has been disabled successfully.` }),
                    onError: (err) => showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to disable user' }),
                });
            }
        });
    };

    const handleEnable = (userId, userName) => {
        enableUser.mutate(userId, {
            onSuccess: () => showModal({ type: 'success', title: 'User Enabled', message: `${userName} has been re-enabled successfully.` }),
            onError: (err) => showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to enable user' }),
        });
    };

    const handleDeleteConfirm = () => {
        deleteUser.mutate(
            { userId: deleteModal.userId, reason: deleteModal.reason },
            {
                onSuccess: () => {
                    setDeleteModal({ open: false, userId: null, reason: '' });
                    showModal({ type: 'success', title: 'User Deleted', message: 'User has been deleted successfully.' });
                },
                onError: (err) => {
                    showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to delete user' });
                },
            }
        );
    };

    const handleSubscriptionConfirm = () => {
        const payload = {
            userId: subscriptionModal.userId,
            action: subscriptionModal.action,
        };
        if (subscriptionModal.action === 'extend') payload.daysToAdd = subscriptionModal.daysToAdd;
        if (subscriptionModal.action === 'cancel') payload.reason = subscriptionModal.reason;

        manageSubscription.mutate(payload, {
            onSuccess: (data) => {
                setSubscriptionModal({ open: false, userId: null, userName: '', action: 'extend', daysToAdd: 30, reason: '' });
                showModal({ type: 'success', title: 'Success', message: data.message || 'Subscription updated successfully.' });
            },
            onError: (err) => {
                showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to manage subscription' });
            },
        });
    };

    const users = usersData?.users || [];
    const pagination = usersData?.pagination || {};
    const deletedUsers = deletedData?.deletedUsers || [];
    const deletedPagination = deletedData?.pagination || {};

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">User Management</h1>
                    <p className="text-sm text-gray-400 mt-1">Manage all platform users</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 p-1 bg-gray-100 rounded-xl w-fit">
                <button
                    onClick={() => setActiveTab('active')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${activeTab === 'active' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    Active Users
                </button>
                <button
                    onClick={() => setActiveTab('deleted')}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${activeTab === 'deleted' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Archive size={14} />
                    Deleted Users
                </button>
            </div>

            {/* Active Users Tab */}
            {activeTab === 'active' && (
                <>
                    {/* Filters */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-4">
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Search by name or email..."
                                    value={filters.search}
                                    onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
                                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                />
                            </div>
                            <select
                                value={filters.status}
                                onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
                                className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                            >
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                            <select
                                value={filters.role}
                                onChange={(e) => setFilters({ ...filters, role: e.target.value, page: 1 })}
                                className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                            >
                                <option value="">All Roles</option>
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    {/* Users Table */}
                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                        {isLoading ? (
                            <div className="flex items-center justify-center py-16">
                                <Loader2 className="animate-spin text-orange-500" size={28} />
                            </div>
                        ) : (
                            <>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">User</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Role</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Phone</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Joined</th>
                                                <th className="text-right px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {users.map((user) => (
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
                                                    <td className="px-5 py-3.5 hidden md:table-cell">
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
                                                    <td className="px-5 py-3.5 text-xs text-gray-400 hidden lg:table-cell">
                                                        {user.phone || '—'}
                                                    </td>
                                                    <td className="px-5 py-3.5 text-xs text-gray-400 hidden lg:table-cell">
                                                        {new Date(user.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-5 py-3.5">
                                                        <div className="flex items-center justify-end gap-1.5">
                                                            {/* Subscription management */}
                                                            <button
                                                                onClick={() => setSubscriptionModal({ open: true, userId: user._id, userName: user.name, action: 'extend', daysToAdd: 30, reason: '' })}
                                                                className="p-1.5 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors"
                                                                title="Manage Subscription"
                                                            >
                                                                <CalendarPlus size={15} />
                                                            </button>
                                                            {user.isActive ? (
                                                                <button
                                                                    onClick={() => handleDisable(user._id, user.name)}
                                                                    className="p-1.5 rounded-lg text-orange-500 hover:bg-orange-50 transition-colors"
                                                                    title="Disable User"
                                                                    disabled={disableUser.isPending}
                                                                >
                                                                    <Ban size={15} />
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    onClick={() => handleEnable(user._id, user.name)}
                                                                    className="p-1.5 rounded-lg text-green-500 hover:bg-green-50 transition-colors"
                                                                    title="Enable User"
                                                                    disabled={enableUser.isPending}
                                                                >
                                                                    <UserCheck size={15} />
                                                                </button>
                                                            )}
                                                            <button
                                                                onClick={() => setDeleteModal({ open: true, userId: user._id, reason: '' })}
                                                                className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                                                                title="Delete User"
                                                            >
                                                                <Trash2 size={15} />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                            {users.length === 0 && (
                                                <tr>
                                                    <td colSpan={6} className="px-5 py-12 text-center text-gray-400 text-sm">No users found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                {pagination.pages > 1 && (
                                    <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
                                        <p className="text-xs text-gray-400">
                                            Page {pagination.page} of {pagination.pages} ({pagination.total} users)
                                        </p>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                                                disabled={filters.page <= 1}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                                            >
                                                <ChevronLeft size={16} />
                                            </button>
                                            <button
                                                onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                                                disabled={filters.page >= pagination.pages}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                                            >
                                                <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </>
            )}

            {/* Deleted Users Tab */}
            {activeTab === 'deleted' && (
                <>
                    {/* Filters */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-4">
                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                                <input
                                    type="text"
                                    placeholder="Search deleted users..."
                                    value={deletedFilters.search}
                                    onChange={(e) => setDeletedFilters({ ...deletedFilters, search: e.target.value, page: 1 })}
                                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                />
                            </div>
                            <select
                                value={deletedFilters.role}
                                onChange={(e) => setDeletedFilters({ ...deletedFilters, role: e.target.value, page: 1 })}
                                className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                            >
                                <option value="">All Roles</option>
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    {/* Deleted Users Table */}
                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                        {deletedLoading ? (
                            <div className="flex items-center justify-center py-16">
                                <Loader2 className="animate-spin text-orange-500" size={28} />
                            </div>
                        ) : (
                            <>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-100 bg-gray-50/50">
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">User</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Role</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Deleted By</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">Reason</th>
                                                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Deleted At</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {deletedUsers.map((user) => (
                                                <tr key={user._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                                                    <td className="px-5 py-3.5">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs font-bold shrink-0">
                                                                {user.name?.charAt(0)?.toUpperCase()}
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p className="font-semibold text-gray-600 text-xs truncate line-through">{user.name}</p>
                                                                <p className="text-[10px] text-gray-400 truncate">{user.email}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-5 py-3.5 hidden md:table-cell">
                                                        <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-gray-100 text-gray-500">
                                                            {user.role}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 hidden md:table-cell">
                                                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${user.deletedBy === 'admin' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                                                            {user.deletedBy}
                                                        </span>
                                                    </td>
                                                    <td className="px-5 py-3.5 text-xs text-gray-400 hidden lg:table-cell max-w-[200px] truncate">
                                                        {user.reason || '—'}
                                                    </td>
                                                    <td className="px-5 py-3.5 text-xs text-gray-400">
                                                        {new Date(user.deletedAt).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                            {deletedUsers.length === 0 && (
                                                <tr>
                                                    <td colSpan={5} className="px-5 py-12 text-center text-gray-400 text-sm">No deleted users found</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                {deletedPagination.pages > 1 && (
                                    <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
                                        <p className="text-xs text-gray-400">
                                            Page {deletedPagination.page} of {deletedPagination.pages} ({deletedPagination.total} users)
                                        </p>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => setDeletedFilters({ ...deletedFilters, page: deletedFilters.page - 1 })}
                                                disabled={deletedFilters.page <= 1}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                                            >
                                                <ChevronLeft size={16} />
                                            </button>
                                            <button
                                                onClick={() => setDeletedFilters({ ...deletedFilters, page: deletedFilters.page + 1 })}
                                                disabled={deletedFilters.page >= deletedPagination.pages}
                                                className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
                                            >
                                                <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </>
            )}

            {/* Delete User Modal */}
            {deleteModal.open && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={() => setDeleteModal({ open: false, userId: null, reason: '' })}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                                    <Trash2 size={20} className="text-red-600" />
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">Delete User</h3>
                            </div>
                            <button onClick={() => setDeleteModal({ open: false, userId: null, reason: '' })} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500">This action will permanently remove the user. Please provide a reason (optional).</p>
                        <textarea
                            value={deleteModal.reason}
                            onChange={(e) => setDeleteModal({ ...deleteModal, reason: e.target.value })}
                            placeholder="Reason for deletion..."
                            rows={3}
                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all resize-none"
                        />
                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setDeleteModal({ open: false, userId: null, reason: '' })}
                                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteConfirm}
                                disabled={deleteUser.isPending}
                                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-red-600 hover:bg-red-700 text-white transition-colors disabled:opacity-50 flex items-center gap-2"
                            >
                                {deleteUser.isPending && <Loader2 size={14} className="animate-spin" />}
                                Delete User
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Subscription Management Modal */}
            {subscriptionModal.open && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={() => setSubscriptionModal({ open: false, userId: null, userName: '', action: 'extend', daysToAdd: 30, reason: '' })}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                                    <CalendarPlus size={20} className="text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">Manage Subscription</h3>
                                    <p className="text-xs text-gray-400">{subscriptionModal.userName}</p>
                                </div>
                            </div>
                            <button onClick={() => setSubscriptionModal({ open: false, userId: null, userName: '', action: 'extend', daysToAdd: 30, reason: '' })} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Action Toggle */}
                        <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
                            <button
                                onClick={() => setSubscriptionModal({ ...subscriptionModal, action: 'extend' })}
                                className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${subscriptionModal.action === 'extend' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
                            >
                                Extend
                            </button>
                            <button
                                onClick={() => setSubscriptionModal({ ...subscriptionModal, action: 'cancel' })}
                                className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${subscriptionModal.action === 'cancel' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-500'}`}
                            >
                                Cancel
                            </button>
                        </div>

                        {subscriptionModal.action === 'extend' ? (
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Days to Add</label>
                                <input
                                    type="number"
                                    value={subscriptionModal.daysToAdd}
                                    onChange={(e) => setSubscriptionModal({ ...subscriptionModal, daysToAdd: parseInt(e.target.value) || 0 })}
                                    min={1}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
                                />
                            </div>
                        ) : (
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Cancellation Reason (optional)</label>
                                <textarea
                                    value={subscriptionModal.reason}
                                    onChange={(e) => setSubscriptionModal({ ...subscriptionModal, reason: e.target.value })}
                                    placeholder="Reason for cancellation..."
                                    rows={3}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all resize-none"
                                />
                            </div>
                        )}

                        <div className="flex gap-3 justify-end">
                            <button
                                onClick={() => setSubscriptionModal({ open: false, userId: null, userName: '', action: 'extend', daysToAdd: 30, reason: '' })}
                                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubscriptionConfirm}
                                disabled={manageSubscription.isPending}
                                className={`px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-colors disabled:opacity-50 flex items-center gap-2
                                    ${subscriptionModal.action === 'extend' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-red-600 hover:bg-red-700'}`}
                            >
                                {manageSubscription.isPending && <Loader2 size={14} className="animate-spin" />}
                                {subscriptionModal.action === 'extend' ? 'Extend Subscription' : 'Cancel Subscription'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
