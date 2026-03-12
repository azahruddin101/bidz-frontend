import React, { useEffect, useRef } from 'react';
import { Phone, ArrowRight, TrendingUp, Award, Users } from 'lucide-react';
import gsap from 'gsap';

const STATS = [
    { icon: <Users size={18} />, value: '2,400+', label: 'Businesses Helped' },
    { icon: <TrendingUp size={18} />, value: '₹180 Cr+', label: 'Tenders Won' },
    { icon: <Award size={18} />, value: '98%', label: 'Success Rate' },
];

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-anim", {
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                delay: 0.3
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={heroRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
            style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&q=80&w=1920)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            {/* Uniform dark overlay with brand-red tint */}
            <div className="absolute inset-0 bg-black/70" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-red-950/40" />

            <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 text-center flex flex-col items-center">

                    {/* Eyebrow */}
                    <div className="hero-anim inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-orange-400/40 bg-orange-400/10 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                        <span className="text-orange-300 font-semibold tracking-widest text-xs uppercase">
                            Welcome to Gem E-Pulse
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="hero-anim text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.08] tracking-tight mb-6 max-w-4xl">
                        Revolutionizing the{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
                            Tendering
                        </span>{' '}
                        Participation Process.
                    </h1>

                    {/* Subheading */}
                    <p className="hero-anim text-lg md:text-xl text-gray-300/90 leading-relaxed mb-10 max-w-2xl">
                        End-to-end GeM portal solutions — identify, bid, and win government tenders seamlessly with expert guidance at every step.
                    </p>

                    {/* CTAs */}
                    <div className="hero-anim flex flex-col sm:flex-row gap-4 justify-center mb-14">
                        <button className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-white text-base bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 shadow-lg shadow-red-900/40 hover:shadow-xl hover:shadow-red-900/50 transition-all duration-200 hover:-translate-y-0.5">
                            Get Started
                            <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                        </button>
                        <a href="tel:+919876543210"
                            className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-white text-base border-2 border-white/25 hover:border-orange-400/60 hover:bg-white/10 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5">
                            <Phone size={17} className="text-orange-400" />
                            Call Now
                        </a>
                    </div>

                    {/* Social proof */}
                    <div className="hero-anim flex items-center justify-center gap-3 mb-10">
                        <div className="flex -space-x-2">
                            {['R','S','P','A'].map((l, i) => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center text-xs font-bold text-white"
                                    style={{ background: ['#dc2626','#ea580c','#d97706','#ca8a04'][i] }}>
                                    {l}
                                </div>
                            ))}
                        </div>
                        <div className="text-left">
                            <div className="flex gap-0.5">
                                {[1,2,3,4,5].map(i => (
                                    <svg key={i} viewBox="0 0 24 24" fill="#f97316" className="w-4 h-4">
                                        <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-gray-400 text-xs mt-0.5 font-medium">4.9/5 from <span className="text-white font-semibold">500+ professionals</span></p>
                        </div>
                    </div>

                    {/* Stat chips */}
                    <div className="hero-anim flex flex-wrap gap-3 justify-center">
                        {STATS.map(({ icon, value, label }) => (
                            <div key={label}
                                className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/8 border border-white/12 backdrop-blur-md">
                                <span className="text-orange-400">{icon}</span>
                                <div className="text-left">
                                    <p className="text-white font-black text-sm leading-none">{value}</p>
                                    <p className="text-gray-400 text-[11px] mt-0.5 leading-none">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/40">
                <span className="text-[10px] font-semibold tracking-widest uppercase">Scroll</span>
                <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
            </div>
        </div>
    );
};

export default Hero;
