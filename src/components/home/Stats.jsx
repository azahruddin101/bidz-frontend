import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const statsData = [
    { value: '500+', label: 'Tenders Analyzed' },
    { value: '1,200+', label: 'Learners Mentored' },
    { value: '10+', label: 'Years of Experience' },
    { value: '98%', label: 'Success Rate' },
];

const Stats = () => {
    const statsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".stat-item", {
                scrollTrigger: {
                    trigger: statsRef.current,
                    start: "top 80%",
                },
                scale: 0.8,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.5)"
            });
        }, statsRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={statsRef} className="py-20 bg-black text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-red-900/20 blur-3xl rounded-full w-[800px] h-[800px] -top-96 -left-96"></div>
            <div className="absolute inset-0 bg-orange-900/20 blur-3xl rounded-full w-[800px] h-[800px] -bottom-96 -right-96"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <h2 className="text-sm font-bold tracking-widest uppercase mb-4 text-orange-500">Numbers Don't Lie</h2>
                <h3 className="text-4xl md:text-5xl font-extrabold mb-16">Empowering Your GeM Journey</h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-800">
                    {statsData.map((stat, idx) => (
                        <div key={idx} className="stat-item flex flex-col items-center justify-center p-4 hover:scale-105 transition-transform">
                            <span className="text-5xl md:text-6xl font-bold text-red-500 mb-2 drop-shadow-lg">{stat.value}</span>
                            <span className="text-lg md:text-xl text-gray-300 font-medium tracking-wide text-center uppercase">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Stats;
