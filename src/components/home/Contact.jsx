import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Loader2, MessageCircle, ArrowRight, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSubmitContact } from '../../api/contact';
import { useNotificationStore } from '../../store/notificationStore';

gsap.registerPlugin(ScrollTrigger);

const CONTACT_ITEMS = [
    {
        icon: <Phone size={20} />,
        label: 'Call Us',
        value: '+91 98765 43210',
        href: 'tel:+919876543210',
    },
    {
        icon: <Mail size={20} />,
        label: 'Email Us',
        value: 'support@gemepulse.com',
        href: 'mailto:support@gemepulse.com',
    },
    {
        icon: <MapPin size={20} />,
        label: 'Location',
        value: 'Lucknow, Uttar Pradesh, India',
        href: null,
    },
];

const INPUT_BASE =
    'w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-red-400 focus:ring-2 focus:ring-red-100';

const Contact = () => {
    const contactRef = useRef(null);
    const { showModal } = useNotificationStore();
    const submitContact = useSubmitContact();

    const [formData, setFormData] = useState({
        companyName: '',
        email: '',
        mobile: '',
        message: ''
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".contact-info", {
                scrollTrigger: {
                    trigger: contactRef.current,
                    start: "top 80%",
                },
                x: -50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            });

            gsap.from(".contact-form", {
                scrollTrigger: {
                    trigger: contactRef.current,
                    start: "top 80%",
                },
                x: 50,
                opacity: 0,
                duration: 0.8,
                ease: "power2.out"
            });
        }, contactRef);
        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.companyName || !formData.email || !formData.mobile || !formData.message) {
            showModal({
                type: 'error',
                title: 'Missing Information',
                message: 'Please fill in all the fields before submitting.'
            });
            return;
        }

        submitContact.mutate(formData, {
            onSuccess: (data) => {
                showModal({
                    type: 'success',
                    title: 'Message Sent',
                    message: data.message || 'Thank you for contacting us! We will get back to you soon.'
                });
                setFormData({ companyName: '', email: '', mobile: '', message: '' });
            },
            onError: (error) => {
                showModal({
                    type: 'error',
                    title: 'Submission Failed',
                    message: error?.response?.data?.message || 'Failed to submit contact form. Please try again later.'
                });
            }
        });
    };

    return (
        <section id="contact" ref={contactRef} className="py-24 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section label */}
                <div className="text-center mb-14">
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-orange-600 bg-orange-100 mb-4">
                        Need More Information?
                    </span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Get in Touch <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">With Us</span>
                    </h2>
                    <p className="mt-3 text-gray-500 text-lg max-w-xl mx-auto">
                        We're here to answer all your questions about GeM Training and Tender Services.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">

                    {/* ── Left Info Panel ── */}
                    <div className="contact-info lg:col-span-2 rounded-3xl overflow-hidden bg-white border border-gray-100 shadow-xl shadow-gray-200/40 p-8 lg:p-10 flex flex-col justify-between gap-8">

                        <div>
                            <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Reach Out to Us</h3>
                            <p className="text-gray-500 text-sm leading-relaxed max-w-md">
                                Connect with our team of GeM experts. We respond within 2 business hours.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {CONTACT_ITEMS.map(({ icon, label, value, href }) => {
                                const inner = (
                                    <div className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-gray-50 border border-gray-200 hover:bg-white transition-colors group">
                                        <div className="shrink-0 w-11 h-11 rounded-xl flex items-center justify-center bg-white border border-gray-200 text-red-500">
                                            {icon}
                                        </div>
                                        <div>
                                            <p className="text-gray-500 text-xs font-medium mb-0.5">{label}</p>
                                            <p className="text-gray-900 font-semibold text-sm leading-tight">{value}</p>
                                        </div>
                                        {href && (
                                            <ArrowRight size={14} className="ml-auto text-gray-300 group-hover:text-gray-500 transition-colors" />
                                        )}
                                    </div>
                                );
                                return href
                                    ? <a key={label} href={href}>{inner}</a>
                                    : <div key={label}>{inner}</div>;
                            })}
                        </div>

                        {/* WhatsApp CTA */}
                        <div className="space-y-3 border-t border-gray-100 pt-6">
                            <div className="flex items-center justify-center gap-1.5 text-gray-500 text-xs">
                                <Clock size={11} />
                                <span>Mon - Sat, 9 AM - 7 PM IST</span>
                            </div>
                            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-center gap-2.5 w-full py-3 rounded-2xl font-semibold text-sm text-gray-700 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors">
                                <MessageCircle size={18} />
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* ── Right Form Panel ── */}
                    <div className="contact-form lg:col-span-3">
                        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/70 border border-gray-100 overflow-hidden h-full">
                            {/* Form header */}
                            <div className="px-8 py-6 border-b border-gray-100 bg-gradient-to-r from-red-50 to-orange-50">
                                <h4 className="text-xl font-extrabold text-gray-900">Send a Message</h4>
                                <p className="text-sm text-gray-500 mt-1">Fill in the form and we'll get back to you shortly.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="px-8 py-7 space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Company Name</label>
                                        <input
                                            type="text"
                                            name="companyName"
                                            value={formData.companyName}
                                            onChange={handleChange}
                                            placeholder="e.g. Acme Pvt. Ltd."
                                            className={INPUT_BASE}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Email Address</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@company.com"
                                            className={INPUT_BASE}
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Mobile Number</label>
                                    <input
                                        type="tel"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210"
                                        className={INPUT_BASE}
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Your Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us how we can help you with GeM Registration, Tender Bidding, or Training..."
                                        className={`${INPUT_BASE} h-32 resize-none`}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitContact.isLoading}
                                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-bold text-white text-base bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-lg shadow-red-200 hover:shadow-xl hover:shadow-red-300 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5"
                                >
                                    {submitContact.isLoading
                                        ? <><Loader2 className="animate-spin" size={18} /> Sending…</>
                                        : <>Submit Request <ArrowRight size={17} /></>}
                                </button>

                                <p className="text-center text-xs text-gray-400">
                                    By submitting, you agree to our privacy policy. We never share your data.
                                </p>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
