'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface CultureSectionProps {
    onLearnMore: () => void;
}

export default function CultureSection({ onLearnMore }: CultureSectionProps) {
    return (
        <section className="bg-[#f4f4ef] py-24 md:py-40">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* Left Side: Large Editorial Image */}
                    <div className="w-full aspect-[4/5] bg-gray-200 overflow-hidden relative group">
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                            alt="iXDesign Studio Culture"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                        />
                    </div>

                    {/* Right Side: Typography and Call to Action */}
                    <div className="flex flex-col justify-center">
                        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-8 border-b border-gray-300 pb-4 w-fit">
                            Culture
                        </p>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight text-gray-900 mb-8">
                            iXDesign Studio is among just a handful of leading American architecture design firms certified as a B Corporation.
                        </h2>

                        <p className="text-lg font-light text-gray-600 mb-12 leading-relaxed max-w-xl">
                            We are committed to balancing financial success with positive environmental and social impact. Our practice is built on the belief that architecture should be rooted in its place, deeply responsive to the natural environment, and crafted to enrich the communities it serves.
                        </p>

                        <button
                            onClick={onLearnMore}
                            className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all w-fit"
                        >
                            <span>Learn More</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}