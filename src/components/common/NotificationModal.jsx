import React, { useEffect, useRef } from 'react';
import { useNotificationStore } from '../../store/notificationStore';
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react';

const NotificationModal = () => {
    const { isOpen, type, title, message, closeModal, onConfirm } = useNotificationStore();
    const modalRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            modalRef.current?.showModal();
        } else {
            modalRef.current?.close();
        }
    }, [isOpen]);

    const getIcon = () => {
        switch (type) {
            case 'success': return <CheckCircle2 className="text-green-500" size={48} />;
            case 'error': return <XCircle className="text-red-500" size={48} />;
            case 'warning': return <AlertTriangle className="text-orange-500" size={48} />;
            default: return <Info className="text-blue-500" size={48} />;
        }
    };

    const handleConfirm = () => {
        if (onConfirm) onConfirm();
        closeModal();
    };

    return (
        <dialog ref={modalRef} className="modal modal-bottom sm:modal-middle" onClose={closeModal}>
            <div className="modal-box p-0 overflow-hidden bg-white border border-orange-100 rounded-3xl shadow-2xl max-w-sm mx-auto">
                <div className={`h-1.5 w-full ${type === 'success' ? 'bg-green-500' :
                    type === 'error' ? 'bg-red-500' :
                        type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                    }`}></div>

                <div className="p-6">
                    <button
                        onClick={closeModal}
                        className="btn btn-xs btn-circle btn-ghost absolute right-3 top-4 opacity-40 hover:opacity-100"
                    >
                        <X size={16} />
                    </button>

                    <div className="flex flex-col items-center text-center">
                        <div className="mb-4 p-3 bg-gray-50 rounded-2xl">
                            {React.cloneElement(getIcon(), { size: 40 })}
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-1 tracking-tight">
                            {title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed px-4">
                            {message}
                        </p>
                    </div>

                    <div className="mt-8 flex justify-center">
                        <button
                            onClick={handleConfirm}
                            className={`w-full sm:w-auto px-10 py-2.5 rounded-xl font-bold text-white text-sm transition-all shadow-md active:scale-95 ${type === 'success' ? 'bg-green-600 hover:bg-green-700' :
                                type === 'error' ? 'bg-red-600 hover:bg-red-700' :
                                    type === 'warning' ? 'bg-orange-600 hover:bg-orange-700' :
                                        'bg-blue-600 hover:bg-blue-700'
                                }`}
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            </div>
            <form method="dialog" className="modal-backdrop bg-black/30 backdrop-blur-[2px]">
                <button>close</button>
            </form>
        </dialog>
    );
};

export default NotificationModal;
