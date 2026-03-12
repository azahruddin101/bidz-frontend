import React, { useState } from 'react';
import {
    useAdminPlans,
    useCreatePlan,
    useUpdatePlan,
    useDeletePlan
} from '../../api/admin';
import { useNotificationStore } from '../../store/notificationStore';
import {
    Plus,
    Edit3,
    Trash2,
    Loader2,
    X,
    Package,
    Check,
    XCircle,
    Zap
} from 'lucide-react';

const emptyPlan = {
    name: 'go',
    displayName: '',
    description: '',
    price: 0,
    currency: 'INR',
    documentsAllowed: 1,
    durationDays: 30,
    features: [''],
};

const AdminPlans = () => {
    const [modal, setModal] = useState({ open: false, mode: 'create', plan: null }); // mode: 'create' | 'edit'

    const { showModal } = useNotificationStore();
    const { data: plans, isLoading } = useAdminPlans();
    const createPlan = useCreatePlan();
    const updatePlan = useUpdatePlan();
    const deletePlan = useDeletePlan();

    const [formData, setFormData] = useState({ ...emptyPlan });

    const openCreate = () => {
        setFormData({ ...emptyPlan });
        setModal({ open: true, mode: 'create', plan: null });
    };

    const openEdit = (plan) => {
        setFormData({
            name: plan.name,
            displayName: plan.displayName,
            description: plan.description || '',
            price: plan.price,
            currency: plan.currency || 'INR',
            documentsAllowed: plan.documentsAllowed,
            durationDays: plan.durationDays || 30,
            features: plan.features?.length ? [...plan.features] : [''],
            isActive: plan.isActive,
        });
        setModal({ open: true, mode: 'edit', plan });
    };

    const closeModal = () => {
        setModal({ open: false, mode: 'create', plan: null });
    };

    const handleFeatureChange = (index, value) => {
        const newFeatures = [...formData.features];
        newFeatures[index] = value;
        setFormData({ ...formData, features: newFeatures });
    };

    const addFeature = () => {
        setFormData({ ...formData, features: [...formData.features, ''] });
    };

    const removeFeature = (index) => {
        const newFeatures = formData.features.filter((_, i) => i !== index);
        setFormData({ ...formData, features: newFeatures.length ? newFeatures : [''] });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanFeatures = formData.features.filter(f => f.trim());
        const payload = { ...formData, features: cleanFeatures };

        if (modal.mode === 'create') {
            createPlan.mutate(payload, {
                onSuccess: () => {
                    closeModal();
                    showModal({ type: 'success', title: 'Plan Created', message: 'Subscription plan has been created successfully.' });
                },
                onError: (err) => showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to create plan' }),
            });
        } else {
            const { name, currency, ...updateData } = payload;
            updatePlan.mutate({ planId: modal.plan._id, ...updateData }, {
                onSuccess: () => {
                    closeModal();
                    showModal({ type: 'success', title: 'Plan Updated', message: 'Subscription plan has been updated successfully.' });
                },
                onError: (err) => showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to update plan' }),
            });
        }
    };

    const handleDelete = (plan) => {
        showModal({
            type: 'warning',
            title: 'Delete Plan',
            message: `Are you sure you want to delete "${plan.displayName}"? This will deactivate the plan.`,
            onConfirm: () => {
                deletePlan.mutate(plan._id, {
                    onSuccess: () => showModal({ type: 'success', title: 'Plan Deleted', message: 'Plan has been deactivated successfully.' }),
                    onError: (err) => showModal({ type: 'error', title: 'Error', message: err?.response?.data?.message || 'Failed to delete plan' }),
                });
            }
        });
    };

    const planColors = {
        go: { gradient: 'from-emerald-500 to-teal-600', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
        plus: { gradient: 'from-blue-500 to-indigo-600', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
        pro: { gradient: 'from-purple-500 to-pink-600', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Subscription Plans</h1>
                    <p className="text-sm text-gray-400 mt-1">Create and manage subscription plans</p>
                </div>
                <button
                    onClick={openCreate}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white text-sm font-bold shadow-lg shadow-red-500/20 transition-all active:scale-95"
                >
                    <Plus size={16} />
                    Create Plan
                </button>
            </div>

            {/* Plans Grid */}
            {isLoading ? (
                <div className="flex items-center justify-center py-16">
                    <Loader2 className="animate-spin text-orange-500" size={32} />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {(plans || []).map((plan) => {
                        const color = planColors[plan.name] || planColors.go;
                        return (
                            <div key={plan._id} className={`bg-white rounded-2xl border ${plan.isActive ? 'border-gray-100' : 'border-red-100 opacity-60'} overflow-hidden hover:shadow-lg transition-all duration-300 group`}>
                                <div className={`h-2 bg-gradient-to-r ${color.gradient}`} />
                                <div className="p-6 space-y-5">
                                    {/* Plan Header */}
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-bold text-gray-900 text-lg">{plan.displayName}</h3>
                                                {!plan.isActive && (
                                                    <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-600 uppercase">Inactive</span>
                                                )}
                                            </div>
                                            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${color.bg} ${color.text} uppercase tracking-wider`}>
                                                {plan.name}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-3xl font-bold text-gray-900">₹{plan.price}</p>
                                            <p className="text-[10px] text-gray-400 font-medium">/{plan.durationDays} days</p>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    {plan.description && (
                                        <p className="text-xs text-gray-400 leading-relaxed">{plan.description}</p>
                                    )}

                                    {/* Features */}
                                    <div className="space-y-2">
                                        <p className="text-[10px] font-bold uppercase text-gray-300 tracking-wider">Features</p>
                                        {plan.features?.map((feature, i) => (
                                            <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                                                <Check size={14} className={`shrink-0 ${color.text}`} />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Metadata */}
                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <span className="text-[10px] text-gray-300 font-medium">
                                            Docs: {plan.documentsAllowed === -1 ? 'Unlimited' : plan.documentsAllowed}
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <button
                                                onClick={() => openEdit(plan)}
                                                className="p-2 rounded-lg text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
                                                title="Edit"
                                            >
                                                <Edit3 size={15} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(plan)}
                                                className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                                                title="Delete"
                                                disabled={deletePlan.isPending}
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {(!plans || plans.length === 0) && (
                        <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-400">
                            <Package size={48} className="mb-3 opacity-40" />
                            <p className="text-sm font-medium">No plans created yet</p>
                            <p className="text-xs mt-1">Click "Create Plan" to get started</p>
                        </div>
                    )}
                </div>
            )}

            {/* Create/Edit Plan Modal */}
            {modal.open && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={closeModal}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-5" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${modal.mode === 'create' ? 'bg-green-100' : 'bg-blue-100'}`}>
                                    {modal.mode === 'create' ? <Plus size={20} className="text-green-600" /> : <Edit3 size={20} className="text-blue-600" />}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">
                                    {modal.mode === 'create' ? 'Create New Plan' : 'Edit Plan'}
                                </h3>
                            </div>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Plan Name (only for create) */}
                            {modal.mode === 'create' && (
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2">Plan Name *</label>
                                    <select
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                        required
                                    >
                                        <option value="go">Go</option>
                                        <option value="plus">Plus</option>
                                        <option value="pro">Pro</option>
                                    </select>
                                </div>
                            )}

                            {/* Display Name */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Display Name *</label>
                                <input
                                    type="text"
                                    value={formData.displayName}
                                    onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                                    placeholder="e.g. Basic Plan"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Plan description..."
                                    rows={2}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all resize-none"
                                />
                            </div>

                            {/* Price & Duration */}
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2">Price (₹) *</label>
                                    <input
                                        type="number"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                                        min={0}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-2">Duration (days)</label>
                                    <input
                                        type="number"
                                        value={formData.durationDays}
                                        onChange={(e) => setFormData({ ...formData, durationDays: parseInt(e.target.value) || 30 })}
                                        min={1}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Documents Allowed */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Documents Allowed *</label>
                                <input
                                    type="number"
                                    value={formData.documentsAllowed}
                                    onChange={(e) => setFormData({ ...formData, documentsAllowed: parseInt(e.target.value) })}
                                    min={-1}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                    required
                                />
                                <p className="text-[10px] text-gray-400 mt-1">Use -1 for unlimited</p>
                            </div>

                            {/* Active Toggle (only for edit) */}
                            {modal.mode === 'edit' && (
                                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                    <span className="text-xs font-semibold text-gray-600">Active Status</span>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.isActive}
                                            onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                                            className="sr-only peer"
                                        />
                                        <div className="w-9 h-5 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                                    </label>
                                </div>
                            )}

                            {/* Features */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-2">Features</label>
                                <div className="space-y-2">
                                    {formData.features.map((feature, index) => (
                                        <div key={index} className="flex gap-2">
                                            <input
                                                type="text"
                                                value={feature}
                                                onChange={(e) => handleFeatureChange(index, e.target.value)}
                                                placeholder={`Feature ${index + 1}`}
                                                className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-400 transition-all"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeFeature(index)}
                                                className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                                            >
                                                <XCircle size={18} />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addFeature}
                                        className="flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600 transition-colors"
                                    >
                                        <Plus size={14} />
                                        Add Feature
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="flex gap-3 justify-end pt-2">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={createPlan.isPending || updatePlan.isPending}
                                    className="px-6 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white transition-all disabled:opacity-50 flex items-center gap-2"
                                >
                                    {(createPlan.isPending || updatePlan.isPending) && <Loader2 size={14} className="animate-spin" />}
                                    {modal.mode === 'create' ? 'Create Plan' : 'Update Plan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminPlans;
