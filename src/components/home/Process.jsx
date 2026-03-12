
import React, { useEffect, useRef } from 'react';
import { Search, FileText, CheckCircle, ShieldCheck, Send, HeadphonesIcon, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        id: '01',
        icon: <Search className="w-8 h-8" />,
        title: 'Precision Identify',
        desc: 'We algorithmically match your business profile with the highest-probability government tenders available on the portal, ensuring you only bid on what you can win.',
        colSpan: 'md:col-span-2 lg:col-span-8',
        bgClass: 'bg-red-50 text-red-600',
        darkBgClass: 'dark:bg-red-950/20 dark:text-red-400',
        borderClass: 'border-red-100 dark:border-red-900/30'
    },
    {
        id: '02',
        icon: <FileText className="w-8 h-8" />,
        title: 'Deep Review',
        desc: 'Comprehensive criteria analysis to map out timelines, eligibility, and hidden requirements before investing effort.',
        colSpan: 'md:col-span-2 lg:col-span-4',
        bgClass: 'bg-orange-50 text-orange-600',
        darkBgClass: 'dark:bg-orange-950/20 dark:text-orange-400',
        borderClass: 'border-orange-100 dark:border-orange-900/30'
    },
    {
        id: '03',
        icon: <CheckCircle className="w-8 h-8" />,
        title: 'Strategic Prepare',
        desc: 'Structuring highly competitive documents and transparent pricing models tailored to the buyer.',
        colSpan: 'md:col-span-2 lg:col-span-4',
        bgClass: 'bg-amber-50 text-amber-600',
        darkBgClass: 'dark:bg-amber-950/20 dark:text-amber-400',
        borderClass: 'border-amber-100 dark:border-amber-900/30'
    },
    {
        id: '04',
        icon: <ShieldCheck className="w-8 h-8" />,
        title: 'Quality Assurance',
        desc: 'Rigorous compliance checking against all stated norms to prevent technical disqualifications.',
        colSpan: 'md:col-span-2 lg:col-span-4',
        bgClass: 'bg-rose-50 text-rose-600',
        darkBgClass: 'dark:bg-rose-950/20 dark:text-rose-400',
        borderClass: 'border-rose-100 dark:border-rose-900/30'
    },
    {
        id: '05',
        icon: <Send className="w-8 h-8" />,
        title: 'Flawless Submit',
        desc: 'Executing the critical final bid upload securely and ahead of the stringent tender deadlines.',
        colSpan: 'md:col-span-2 lg:col-span-4',
        bgClass: 'bg-pink-50 text-pink-600',
        darkBgClass: 'dark:bg-pink-950/20 dark:text-pink-400',
        borderClass: 'border-pink-100 dark:border-pink-900/30'
    },
    {
        id: '06',
        icon: <HeadphonesIcon className="w-8 h-8" />,
        title: 'Continuous Tracking',
        desc: 'Active post-bid tracking, query resolution, and complete assistance until the contract is fully awarded.',
        colSpan: 'md:col-span-2 lg:col-span-12',
        bgClass: 'bg-base-200 text-base-content',
        darkBgClass: 'dark:bg-gray-900/40 dark:text-gray-300',
        borderClass: 'border-base-300'
    }
];

const Process = () => {
    const bentoRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.from(".bento-header", {
                scrollTrigger: {
                    trigger: bentoRef.current,
                    start: "top 80%",
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out"
            });

            // individual bento boxes
            gsap.fromTo(".bento-box",
                { y: 50, opacity: 0, scale: 0.95 },
                {
                    scrollTrigger: {
                        trigger: ".bento-grid",
                        start: "top 95%", // fire immediately as it enters
                    },
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.7,
                    stagger: 0.1,
                    ease: "back.out(1.2)"
                }
            );
        }, bentoRef);
        return () => ctx.revert();
    }, []);

    return (
        <div id="about" ref={bentoRef} className="py-24 bg-base-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="bento-header text-sm text-red-600 font-bold tracking-[0.2em] uppercase mb-4">Our Methodology</h2>
                    <h3 className="bento-header text-4xl md:text-5xl font-extrabold text-base-content mb-6 leading-tight">
                        Streamlined <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-orange-500">Excellence</span>
                    </h3>
                    <p className="bento-header text-lg text-base-content/70">
                        A transparent, six-step framework engineered to simplify complex government tendering processes into actionable success.
                    </p>
                </div>

                <div className="bento-grid grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-4 lg:gap-6 auto-rows-min">
                    {steps.map((step) => (
                        <div
                            key={step.id}
                            className={`bento-box group relative overflow-hidden rounded-3xl p-8 border ${step.borderClass} ${step.bgClass} transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${step.colSpan} flex flex-col justify-between`}
                        >
                            {/* Giant Watermark Number */}
                            <div className="absolute -top-10 -right-4 text-[140px] font-black opacity-[0.04] leading-none select-none pointer-events-none group-hover:opacity-[0.08] transition-opacity duration-500">
                                {step.id}
                            </div>

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-4 rounded-2xl bg-white/50 backdrop-blur-sm shadow-sm group-hover:scale-110 transition-transform duration-300">
                                        {step.icon}
                                    </div>
                                    <span className="font-bold text-lg opacity-40">Step {step.id}</span>
                                </div>

                                <div className="mt-auto">
                                    <h4 className="text-2xl font-extrabold mb-3 line-clamp-1">{step.title}</h4>
                                    <p className="text-sm md:text-base opacity-80 leading-relaxed font-medium">
                                        {step.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Hover Indicator Line */}
                            <div className="absolute bottom-0 left-0 h-1 w-0 bg-current opacity-20 group-hover:w-full transition-all duration-700 ease-out"></div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default Process;
