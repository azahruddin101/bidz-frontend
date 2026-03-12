import React from 'react';

const Skeleton = ({ className }) => (
    <div className={`animate-shimmer rounded ${className}`}></div>
);

export const HeroSkeleton = () => (
    <div className="w-full h-[600px] bg-slate-50/50 flex items-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-col gap-6 max-w-2xl">
                <Skeleton className="h-6 w-32 rounded-full" />
                <div className="space-y-3">
                    <Skeleton className="h-16 w-full rounded-2xl" />
                    <Skeleton className="h-16 w-3/4 rounded-2xl" />
                </div>
                <Skeleton className="h-20 w-full rounded-2xl" />
                <div className="flex gap-4 mt-4">
                    <Skeleton className="h-14 w-44 rounded-2xl" />
                    <Skeleton className="h-14 w-44 rounded-2xl" />
                </div>
            </div>
        </div>
        <div className="absolute top-20 right-[-10%] w-[600px] h-[600px]">
            <Skeleton className="w-full h-full rounded-full opacity-20" />
        </div>
    </div>
);

export const ServicesGridSkeleton = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-28 relative z-10 mb-24 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-8 rounded-3xl shadow-xl border-t-4 border-gray-100 flex flex-col items-center gap-5">
                    <Skeleton className="h-16 w-16 rounded-2xl" />
                    <div className="w-full space-y-2 flex flex-col items-center">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export const PricingSkeleton = () => (
    <div className="py-24 bg-gray-50 w-full">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16 flex flex-col items-center gap-4">
                <Skeleton className="h-10 w-64 rounded-xl" />
                <Skeleton className="h-6 w-96 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="p-8 rounded-3xl bg-white border-2 border-gray-100 shadow-xl flex flex-col gap-6">
                        <Skeleton className="h-12 w-12 rounded-2xl" />
                        <div className="space-y-2">
                            <Skeleton className="h-6 w-1/2" />
                            <Skeleton className="h-10 w-3/4" />
                        </div>
                        <div className="space-y-3">
                            {[1, 2, 3, 4].map(j => <Skeleton key={j} className="h-4 w-full" />)}
                        </div>
                        <Skeleton className="h-14 w-full rounded-2xl mt-auto" />
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const ProcessSkeleton = () => (
    <div className="py-24 bg-white w-full">
        <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16 flex flex-col items-center gap-4">
                <Skeleton className="h-5 w-40 rounded-full" />
                <Skeleton className="h-12 w-80 rounded-xl" />
                <Skeleton className="h-6 w-1/2 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min">
                {[
                    'md:col-span-8', 'md:col-span-4',
                    'md:col-span-4', 'md:col-span-4', 'md:col-span-4',
                    'md:col-span-12'
                ].map((col, i) => (
                    <div key={i} className={`${col} p-8 rounded-3xl border border-gray-100 bg-gray-50/50 min-h-[200px] flex flex-col justify-between gap-6`}>
                        <div className="flex justify-between">
                            <Skeleton className="h-14 w-14 rounded-2xl" />
                            <Skeleton className="h-6 w-16" />
                        </div>
                        <div className="space-y-3">
                            <Skeleton className="h-8 w-1/2" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const ContactSkeleton = () => (
    <div className="py-24 bg-gray-50 w-full rounded-[60px] my-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
                <div className="space-y-4">
                    <Skeleton className="h-6 w-32 rounded-full" />
                    <Skeleton className="h-12 w-full rounded-xl" />
                    <Skeleton className="h-6 w-3/4 rounded-lg" />
                </div>
                <div className="space-y-4 pt-8">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-4 items-center">
                            <Skeleton className="h-12 w-12 rounded-xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-5 w-48" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="bg-white p-10 rounded-[40px] shadow-2xl shadow-gray-200/50 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <Skeleton className="h-14 w-full rounded-2xl" />
                    <Skeleton className="h-14 w-full rounded-2xl" />
                </div>
                <Skeleton className="h-14 w-full rounded-2xl" />
                <Skeleton className="h-14 w-full rounded-2xl" />
                <Skeleton className="h-32 w-full rounded-2xl" />
                <Skeleton className="h-16 w-full rounded-2xl bg-red-100" />
            </div>
        </div>
    </div>
);

export const HomeSkeleton = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <HeroSkeleton />
            <ServicesGridSkeleton />
            
            {/* Creative Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20 w-full">
                <div className="flex flex-col items-center gap-6">
                    <div className="flex items-center gap-3">
                        <Skeleton className="w-8 h-1" />
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="w-8 h-1" />
                    </div>
                    <div className="space-y-3 flex flex-col items-center">
                        <Skeleton className="h-12 w-[600px] max-w-full rounded-xl" />
                        <Skeleton className="h-12 w-[400px] max-w-full rounded-xl" />
                    </div>
                    <Skeleton className="h-6 w-[500px] max-w-full rounded-lg" />
                </div>
            </div>

            {/* Services Rows */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12 w-full mb-24">
                {[1, 2].map((i) => (
                    <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} bg-white rounded-[40px] overflow-hidden shadow-2xl shadow-gray-100 border border-gray-50 h-[500px]`}>
                        <div className="md:w-1/2 h-full">
                            <Skeleton className="h-full w-full rounded-none" />
                        </div>
                        <div className="md:w-1/2 p-16 flex flex-col justify-center gap-8">
                            <Skeleton className="h-5 w-32 rounded-full" />
                            <div className="space-y-3">
                                <Skeleton className="h-12 w-full rounded-xl" />
                                <Skeleton className="h-12 w-3/4 rounded-xl" />
                            </div>
                            <div className="space-y-4">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                            </div>
                            <Skeleton className="h-14 w-48 rounded-2xl" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Stats Section */}
            <div className="bg-slate-900 py-24 w-full">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex flex-col items-center gap-4">
                                <Skeleton className="h-14 w-32 bg-slate-800 rounded-xl" />
                                <Skeleton className="h-5 w-48 bg-slate-800 rounded-lg" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <PricingSkeleton />
            <ProcessSkeleton />
            <ContactSkeleton />
        </div>
    );
};

export default HomeSkeleton;
