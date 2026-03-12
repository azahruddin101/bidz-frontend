import React, { useEffect, useRef } from 'react';
import { Target, MonitorPlay, Users, TrendingUp, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const offeringCards = [
    {
        icon: <Target className="w-8 h-8 text-orange-500" />,
        title: 'GeM Registration',
        desc: 'Complete end-to-end guidance and setup.'
    },
    {
        icon: <MonitorPlay className="w-8 h-8 text-red-500" />,
        title: 'Tender Identification',
        desc: 'Finding perfect matches for your business profiles.'
    },
    {
        icon: <Users className="w-8 h-8 text-teal-500" />,
        title: 'Training Programs',
        desc: 'Learn everything about GeM directly from experts.'
    },
    {
        icon: <TrendingUp className="w-8 h-8 text-purple-500" />,
        title: 'Tender Analysis',
        desc: 'Deep-dive analysis on your competition.'
    }
];

const ServiceCards = [
    {
        img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600",
        title: "Platform Mastery",
        subtitle: "GeM Portal Training",
        body: "Unlock the full potential of the marketplace with our hands-on masterclass tailored to give you a strategic edge."
    },
    {
        img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600",
        title: "Winning Strategies",
        subtitle: "Tender Participation",
        body: "Navigate complex documentation and formatting seamlessly to ensure your bids stand out in every submission."
    },
    {
        img: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=600",
        title: "Zero Friction",
        subtitle: "Business Compliances",
        body: "Focus on your growth while we handle your standard ISO, MSME, and trademark compliances effortlessly."
    }
];

const Services = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".offering-card", {
                scrollTrigger: {
                    trigger: ".offering-grid",
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.7)"
            });

            gsap.from(".creative-header", {
                scrollTrigger: {
                    trigger: ".creative-header",
                    start: "top 80%",
                },
                x: -50,
                opacity: 0,
                duration: 0.8,
                ease: "power3.out"
            });

            gsap.from(".service-row", {
                scrollTrigger: {
                    trigger: ".services-container",
                    start: "top 75%",
                },
                y: 60,
                opacity: 0,
                duration: 0.9,
                stagger: 0.3,
                ease: "power2.out"
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="py-20 bg-base-100 overflow-hidden">
            <div className="offering-grid max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-28 relative z-10 mb-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {offeringCards.map((card, idx) => (
                        <div key={idx} className="offering-card card bg-base-100 shadow-xl border-t-4 border-orange-500 pt-6 px-6 pb-8 hover:-translate-y-2 transition-transform duration-300">
                            <div className="flex flex-col items-center text-center">
                                <div className="mb-4 p-4 rounded-full bg-base-200">
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                                <p className="text-sm text-base-content/70">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="creative-header max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
                <div>
                    <div className="inline-flex items-center gap-3 mb-4">
                        <div className="w-8 h-0.5 bg-red-500"></div>
                        <h2 className="text-sm text-red-600 font-bold tracking-widest uppercase">The Gem E-Pulse Advantage</h2>
                        <div className="w-8 h-0.5 bg-red-500"></div>
                    </div>
                    <h3 className="text-4xl md:text-6xl font-extrabold text-base-content leading-tight">
                        Transforming the <span className="text-orange-500">Tender Landscape</span>
                    </h3>
                    <p className="text-lg text-base-content/70 mt-5 max-w-2xl mx-auto">
                        Step away from standard procedures. We inject strategic intelligence and agility into government tendering to propel your success rates.
                    </p>
                </div>
            </div>

            <div className="services-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
                {ServiceCards.map((srv, idx) => (
                    <div key={idx} className={`service-row flex flex-col ${idx % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-base-100 shadow-xl border border-base-200 rounded-3xl overflow-hidden group`}>
                        <div className="md:w-1/2 relative overflow-hidden h-72 md:h-auto">
                            <img src={srv.img} alt={srv.title} className="absolute inset-0 w-full h-full object-cover transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                        </div>
                        <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center relative bg-base-100 z-10">
                            <span className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-3 block">{srv.subtitle}</span>
                            <h4 className="text-3xl md:text-4xl font-bold mb-6 text-base-content group-hover:text-red-500 transition-colors duration-300">{srv.title}</h4>
                            <p className="text-base-content/70 text-lg leading-relaxed mb-8">
                                {srv.body}
                            </p>
                            <div>
                                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm border-2 border-gray-200 text-gray-700 hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200 group/btn">
                                    Explore Solution
                                    <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
