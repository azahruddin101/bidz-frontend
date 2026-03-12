import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

const COMPANY_LINKS = ['About Us', 'Contact Us'];
const SERVICE_LINKS = ['GeM Registration', 'Tender Support'];
const LEGAL_LINKS = ['Privacy Policy', 'Terms of Use'];

const Footer = () => {
    return (
        <footer className="bg-gray-950 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Main grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-b border-white/[0.06]">

                    {/* Brand col */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-md">
                                <span className="text-white font-black text-sm leading-none">G</span>
                            </div>
                            <span className="text-xl font-black">
                                <span className="text-red-500">Gem</span>
                                <span className="text-orange-400">E-Pulse</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-5">
                            End-to-end GeM portal support for registration, training, and tender participation.
                        </p>

                        {/* Contact mini */}
                        <div className="space-y-2 text-sm text-gray-400">
                            <a href="tel:+919876543210" className="flex items-center gap-2.5 hover:text-white transition-colors duration-150 group">
                                <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-orange-500/50 transition-colors">
                                    <Phone size={12} className="text-orange-400" />
                                </span>
                                +91 98765 43210
                            </a>
                            <a href="mailto:support@gemepulse.com" className="flex items-center gap-2.5 hover:text-white transition-colors duration-150 group">
                                <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-orange-500/50 transition-colors">
                                    <Mail size={12} className="text-orange-400" />
                                </span>
                                support@gemepulse.com
                            </a>
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-orange-400 mb-4">Company</h4>
                        <ul className="space-y-2.5">
                            {COMPANY_LINKS.map(l => (
                                <li key={l}>
                                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-150 flex items-center gap-1 group">
                                        <span className="w-0 group-hover:w-2 h-px bg-orange-500 transition-all duration-200 overflow-hidden" />
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-orange-400 mb-4">Services</h4>
                        <ul className="space-y-2.5 mb-6">
                            {SERVICE_LINKS.map(l => (
                                <li key={l}>
                                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-150 flex items-center gap-1 group">
                                        <span className="w-0 group-hover:w-2 h-px bg-orange-500 transition-all duration-200 overflow-hidden" />
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-orange-400 mb-4">Legal</h4>
                        <ul className="space-y-2.5">
                            {LEGAL_LINKS.map(l => (
                                <li key={l}>
                                    <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-150 flex items-center gap-1 group">
                                        <span className="w-0 group-hover:w-2 h-px bg-orange-500 transition-all duration-200 overflow-hidden" />
                                        {l}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between py-5 gap-3">
                    <p className="text-gray-500 text-sm">© 2026 GemE-Pulse. All Rights Reserved.</p>
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                        <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
                        <span>·</span>
                        <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

