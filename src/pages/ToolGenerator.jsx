import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePreviewPDF, useGeneratePDF } from '../api';
import { toolsData } from '../data/toolsList';
import { ArrowLeft, Download, Eye, FileText } from 'lucide-react';
import { useNotificationStore } from '../store/notificationStore';

const ToolGenerator = () => {
    const { toolId } = useParams();
    const navigate = useNavigate();
    const { showModal } = useNotificationStore();
    const { mutate: previewPDF, isPending: isPreviewing } = usePreviewPDF();
    const { mutate: downloadPDF, isPending: isDownloading } = useGeneratePDF();

    const selectedTool = toolsData.find(t => t.id === toolId);
    const [pdfBlobUrl, setPdfBlobUrl] = useState(null);

    const [formData, setFormData] = useState({
        commandant: '',
        organization: '',
        address: '',
        tenderNo: '',
        companyName: '',
        signatoryName: '',
        designation: '',
        marginTop: 2,
        marginLeft: 2,
        marginRight: 2,
    });

    const [watermark, setWatermark] = useState(null);

    // Protect route if invalid tool ID
    useEffect(() => {
        if (!selectedTool) {
            navigate('/tools');
        }
    }, [selectedTool, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setWatermark(e.target.files[0]);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formPayload = new FormData();
        formPayload.append('templateType', selectedTool.id);
        Object.keys(formData).forEach(key => {
            formPayload.append(key, formData[key]);
        });
        if (watermark) {
            formPayload.append('watermarkImage', watermark);
        }

        previewPDF(formPayload, {
            onSuccess: (blob) => {
                // Create an Object URL from the returned blob for the iframe to preview
                const url = window.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
                setPdfBlobUrl(url);
            },
            onError: (err) => {
                showModal({
                    type: 'error',
                    title: 'Preview Failed',
                    message: err?.response?.data?.message || 'Failed to generate PDF preview'
                });
            }
        });
    };

    const handleDownload = () => {
        const formPayload = new FormData();
        formPayload.append('templateType', selectedTool.id);
        Object.keys(formData).forEach(key => {
            formPayload.append(key, formData[key]);
        });
        if (watermark) {
            formPayload.append('watermarkImage', watermark);
        }

        downloadPDF(formPayload, {
            onSuccess: (blob) => {
                const url = window.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', `${selectedTool.id}_${Date.now()}.pdf`);
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
            },
            onError: (err) => {
                showModal({
                    type: 'error',
                    title: 'Download Failed',
                    message: err?.response?.data?.message || 'Failed to download PDF'
                });
            }
        });
    };

    if (!selectedTool) return null;

    return (
        <div className="py-24 bg-base-200/50 min-h-screen relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-red-500/5 blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-4">

                {/* Back Navigation */}
                <button
                    onClick={() => navigate('/tools')}
                    className="btn btn-ghost btn-sm mb-6 text-base-content/70 hover:text-red-600 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to templates
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left: Form Area */}
                    <div className="bg-base-100 p-8 rounded-3xl shadow-xl border border-base-300">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-2xl hidden sm:block">
                                {selectedTool.icon}
                            </div>
                            <div>
                                <h1 className="text-3xl font-extrabold text-base-content">
                                    {selectedTool.title}
                                </h1>
                                <p className="text-sm text-base-content/60 mt-1">
                                    {selectedTool.desc}
                                </p>
                            </div>
                        </div>

                        {/* Template Selector Section */}
                        <div className="mb-8">
                            <label className="block text-sm font-bold text-base-content/80 mb-3 uppercase tracking-wider">Select Document Template</label>
                            <div className="grid grid-cols-3 gap-3">
                                {[1, 2, 3].map((num) => {
                                    const baseId = selectedTool.id.split('_').slice(0, -1).join('_');
                                    const targetId = `${baseId}_${num}`;
                                    const isActive = selectedTool.id === targetId;

                                    return (
                                        <button
                                            key={num}
                                            type="button"
                                            onClick={() => navigate(`/tools/${targetId}`)}
                                            className={`py-3 px-4 rounded-xl border-2 transition-all font-bold flex flex-col items-center gap-1 ${isActive
                                                ? 'border-red-600 bg-red-50 text-red-600 shadow-sm'
                                                : 'border-base-300 bg-base-200/30 text-base-content/60 hover:border-red-300 hover:bg-red-50/30'
                                                }`}
                                        >
                                            <span className="text-xs opacity-60">Template</span>
                                            <span className="text-lg">0{num}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="divider my-6">Data Fields</div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Commandant / Addressed To</label>
                                    <input type="text" name="commandant" required onChange={handleChange} value={formData.commandant} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="e.g. Director General" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Organization</label>
                                    <input type="text" name="organization" required onChange={handleChange} value={formData.organization} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="e.g. Ministry of Defence" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Tender No</label>
                                    <input type="text" name="tenderNo" required onChange={handleChange} value={formData.tenderNo} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="e.g. TND-12345" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Company Name</label>
                                    <input type="text" name="companyName" required onChange={handleChange} value={formData.companyName} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="Your Company Ltd" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Signatory Name</label>
                                    <input type="text" name="signatoryName" required onChange={handleChange} value={formData.signatoryName} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="e.g. John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Designation</label>
                                    <input type="text" name="designation" required onChange={handleChange} value={formData.designation} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="e.g. CEO" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-base-content/80 mb-2">Address</label>
                                <textarea name="address" required onChange={handleChange} value={formData.address} className="w-full px-4 py-3 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all min-h-[100px]" placeholder="Full Organization Address"></textarea>
                            </div>

                            <div className="grid grid-cols-3 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Top Margin (mm)</label>
                                    <input type="number" name="marginTop" onChange={handleChange} value={formData.marginTop} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="20" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Left Margin (mm)</label>
                                    <input type="number" name="marginLeft" onChange={handleChange} value={formData.marginLeft} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="20" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-base-content/80 mb-2">Right Margin (mm)</label>
                                    <input type="number" name="marginRight" onChange={handleChange} value={formData.marginRight} className="w-full px-4 py-2.5 bg-base-200/50 border border-base-300 rounded-xl focus:ring-2 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all" placeholder="20" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-base-content/80 mb-2">Watermark Image (Optional)</label>
                                <div className="relative group">
                                    <input type="file" accept="image/png, image/jpeg" onChange={handleFileChange} className="file-input file-input-bordered w-full hover:border-red-400 group-focus-within:border-red-500 focus:outline-none" />
                                </div>
                            </div>

                            {/* Error messages are now handled by the global NotificationModal */}

                            <button
                                type="submit"
                                disabled={isPreviewing || isDownloading}
                                className="w-full mt-2 flex justify-center py-4 px-4 rounded-xl text-white font-semibold flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all shadow-lg shadow-red-500/30 group disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isPreviewing ? (
                                    <span className="loading loading-spinner loading-md"></span>
                                ) : (
                                    <>
                                        <Eye className="w-5 h-5" />
                                        Generate & Preview PDF
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Right: PDF Preview Area */}
                    <div className="bg-base-100 p-2 rounded-3xl shadow-xl border border-base-300 flex flex-col h-[800px] xl:h-[900px]">
                        <div className="flex justify-between items-center p-4 border-b border-base-200">
                            <h3 className="font-bold flex items-center gap-2 text-base-content/80">
                                <FileText className="w-5 h-5 text-red-500" />
                                Document Preview
                            </h3>

                            {pdfBlobUrl && (
                                <button
                                    onClick={handleDownload}
                                    disabled={isDownloading}
                                    className="btn btn-sm btn-primary bg-red-600 hover:bg-red-700 border-0 flex items-center gap-2 text-white"
                                >
                                    {isDownloading ? (
                                        <span className="loading loading-spinner loading-xs"></span>
                                    ) : (
                                        <>
                                            <Download className="w-4 h-4" />
                                            Download
                                        </>
                                    )}
                                </button>
                            )}
                        </div>

                        <div className="flex-1 bg-base-200/50 rounded-b-2xl overflow-hidden relative flex items-center justify-center">
                            {pdfBlobUrl ? (
                                <iframe
                                    src={`${pdfBlobUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                                    title="PDF Preview"
                                    className="w-full h-full border-0"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="text-center opacity-40 p-8">
                                    <FileText className="w-20 h-20 mx-auto mb-4 opacity-50" />
                                    <p className="font-medium text-lg">No document generated yet.</p>
                                    <p className="text-sm">Fill out the form and click 'Generate & Preview' to view your document here.</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ToolGenerator;
