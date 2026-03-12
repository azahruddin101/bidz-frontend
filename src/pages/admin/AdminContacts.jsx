import React, { useState } from 'react';
import {
    useAdminContactSubmissions,
    useUpdateContactStatus,
    useDeleteContact,
    useAdminContactStats
} from '../../api/contact';
import { useNotificationStore } from '../../store/notificationStore';
import {
    Mail,
    Phone,
    MessageSquare,
    Search,
    Filter,
    Trash2,
    Eye,
    CheckCircle2,
    Clock,
    X,
    Loader2,
    BarChart3,
    ArrowRight,
    Building2,
    Calendar
} from 'lucide-react';

const AdminContacts = () => {
    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatDateTime = (date) => {
        return new Date(date).toLocaleString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };
    const [filters, setFilters] = useState({
        page: 1,
        status: '',
        search: ''
    });
    const [selectedContact, setSelectedContact] = useState(null);
    const { showModal } = useNotificationStore();

    const { data: contactData, isLoading } = useAdminContactSubmissions(filters);
    const { data: statsData } = useAdminContactStats();
    const updateStatus = useUpdateContactStatus();
    const deleteContact = useDeleteContact();

    const submissions = contactData?.data || [];
    const pagination = contactData?.pagination || {};
    const stats = statsData?.data?.statusBreakdown || contactData?.stats || {};

    const handleStatusChange = (status) => {
        setFilters(prev => ({ ...prev, status, page: 1 }));
    };

    const handleSearch = (e) => {
        setFilters(prev => ({ ...prev, search: e.target.value, page: 1 }));
    };

    const handleViewContact = (contact) => {
        setSelectedContact(contact);
        if (contact.status === 'new') {
            updateStatus.mutate({ id: contact._id, status: 'read' });
        }
    };

    const handleUpdateStatus = (id, newStatus) => {
        updateStatus.mutate({ id, status: newStatus }, {
            onSuccess: () => {
                showModal({ type: 'success', title: 'Status Updated', message: 'Contact status has been updated.' });
                if (selectedContact?._id === id) {
                    setSelectedContact(prev => ({ ...prev, status: newStatus }));
                }
            }
        });
    };

    const handleDelete = (id) => {
        showModal({
            type: 'warning',
            title: 'Delete Submission',
            message: 'Are you sure you want to delete this submission? This will be a soft delete.',
            onConfirm: () => {
                deleteContact.mutate(id, {
                    onSuccess: () => {
                        showModal({ type: 'success', title: 'Deleted', message: 'Submission deleted successfully.' });
                        setSelectedContact(null);
                    }
                });
            }
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'new': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'read': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'responded': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Contact Submissions</h1>
                    <p className="text-sm text-gray-400 mt-1">Manage and respond to user inquiries</p>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.total || 0}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-blue-50 shadow-sm">
                    <p className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">New</p>
                    <p className="text-2xl font-bold text-blue-600">{stats.new || 0}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-yellow-50 shadow-sm">
                    <p className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest mb-1">Read</p>
                    <p className="text-2xl font-bold text-yellow-600">{stats.read || 0}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-green-50 shadow-sm">
                    <p className="text-[10px] font-bold text-green-400 uppercase tracking-widest mb-1">Responded</p>
                    <p className="text-2xl font-bold text-green-600">{stats.responded || 0}</p>
                </div>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-orange-500" size={18} />
                    <input
                        type="text"
                        value={filters.search}
                        onChange={handleSearch}
                        placeholder="Search by name, email, mobile or message..."
                        className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all shadow-sm"
                    />
                </div>
                <div className="flex gap-2 p-1 bg-white border border-gray-200 rounded-2xl shadow-sm w-fit">
                    {['', 'new', 'read', 'responded'].map((status) => (
                        <button
                            key={status}
                            onClick={() => handleStatusChange(status)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${filters.status === status
                                ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-md'
                                : 'text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            {status || 'All'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Submissions Table/List */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50/50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-bold text-gray-400 text-[10px] uppercase tracking-wider">User / Company</th>
                                <th className="px-6 py-4 font-bold text-gray-400 text-[10px] uppercase tracking-wider">Contact</th>
                                <th className="px-6 py-4 font-bold text-gray-400 text-[10px] uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 font-bold text-gray-400 text-[10px] uppercase tracking-wider">Submitted</th>
                                <th className="px-6 py-4 font-bold text-gray-400 text-[10px] uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center">
                                        <Loader2 className="animate-spin text-orange-500 mx-auto" size={24} />
                                    </td>
                                </tr>
                            ) : submissions.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-gray-400">
                                        No submissions found matching your criteria
                                    </td>
                                </tr>
                            ) : (
                                submissions.map((contact) => (
                                    <tr key={contact._id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                                                    <Building2 size={18} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="font-bold text-gray-900 truncate">{contact.companyName}</p>
                                                    <p className="text-[10px] text-gray-400 font-medium">ID: {contact._id.slice(-6)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                                    <Mail size={12} className="text-gray-400" />
                                                    {contact.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                                    <Phone size={12} className="text-gray-400" />
                                                    {contact.mobile}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(contact.status)} capitalize`}>
                                                {contact.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium whitespace-nowrap">
                                                <Clock size={12} />
                                                {formatDate(contact.createdAt)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleViewContact(contact)}
                                                    className="p-2 rounded-xl text-gray-400 hover:text-orange-500 hover:bg-orange-50 transition-all"
                                                    title="View Details"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(contact._id)}
                                                    className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                    <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                            Showing page <span className="font-bold text-gray-900">{pagination.currentPage}</span> of <span className="font-bold text-gray-900">{pagination.totalPages}</span>
                        </p>
                        <div className="flex gap-2">
                            <button
                                disabled={pagination.currentPage === 1}
                                onClick={() => setFilters(prev => ({ ...prev, page: prev.page - 1 }))}
                                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-600 disabled:opacity-50 transition-all hover:bg-gray-50"
                            >
                                Previous
                            </button>
                            <button
                                disabled={pagination.currentPage === pagination.totalPages}
                                onClick={() => setFilters(prev => ({ ...prev, page: prev.page + 1 }))}
                                className="px-4 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-600 disabled:opacity-50 transition-all hover:bg-gray-50"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Contact Detail Modal */}
            {selectedContact && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setSelectedContact(null)}>
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col p-0" onClick={e => e.stopPropagation()}>
                        {/* Modal Header */}
                        <div className="px-8 py-6 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-950 text-white flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg shadow-red-500/20">
                                    <MessageSquare size={24} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold tracking-tight">Submission Details</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusColor(selectedContact.status)} capitalize`}>
                                            {selectedContact.status}
                                        </span>
                                        <span className="text-[10px] text-gray-400 font-medium">#{selectedContact._id.slice(-8)}</span>
                                    </div>
                                </div>
                            </div>
                            <button onClick={() => setSelectedContact(null)} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Content */}
                        <div className="flex-1 overflow-y-auto p-8 space-y-8">
                            {/* User Info Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-gray-100">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                                            <Building2 size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Company Name</p>
                                            <p className="text-sm font-bold text-gray-900">{selectedContact.companyName}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                                            <Mail size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</p>
                                            <p className="text-sm font-bold text-gray-900">{selectedContact.email}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600 shrink-0">
                                            <Phone size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Mobile Number</p>
                                            <p className="text-sm font-bold text-gray-900">{selectedContact.mobile}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                                            <Calendar size={16} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Submission Date</p>
                                            <p className="text-sm font-bold text-gray-900">{formatDateTime(selectedContact.createdAt)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Message Container */}
                            <div className="space-y-3">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                                    <MessageSquare size={12} />
                                    The Message
                                </p>
                                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                    <p className="text-gray-700 leading-relaxed text-sm whitespace-pre-wrap">
                                        {selectedContact.message}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleUpdateStatus(selectedContact._id, 'read')}
                                    disabled={selectedContact.status === 'read' || updateStatus.isPending}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedContact.status === 'read'
                                        ? 'bg-yellow-100 text-yellow-700 opacity-50'
                                        : 'bg-white border border-yellow-200 text-yellow-600 hover:bg-yellow-50'
                                        }`}
                                >
                                    <Clock size={14} />
                                    Mark Read
                                </button>
                                <button
                                    onClick={() => handleUpdateStatus(selectedContact._id, 'responded')}
                                    disabled={selectedContact.status === 'responded' || updateStatus.isPending}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${selectedContact.status === 'responded'
                                        ? 'bg-green-100 text-green-700 opacity-50'
                                        : 'bg-white border border-green-200 text-green-600 hover:bg-green-50'
                                        }`}
                                >
                                    <CheckCircle2 size={14} />
                                    Mark Responded
                                </button>
                            </div>
                            <button
                                onClick={() => handleDelete(selectedContact._id)}
                                className="flex items-center gap-2 px-6 py-2 rounded-xl bg-red-50 text-red-600 text-xs font-bold hover:bg-red-100 transition-all"
                            >
                                <Trash2 size={14} />
                                Delete Permanently
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminContacts;
