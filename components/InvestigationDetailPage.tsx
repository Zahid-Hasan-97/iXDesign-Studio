'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Page } from '../types';
import { investigationsData } from '../data/index';

interface InvestigationDetailProps {
    investigationId: string;
    navigateToPage: (page: Page) => void;
}

export default function InvestigationDetailPage({ investigationId, navigateToPage }: InvestigationDetailProps) {
    const investigation = investigationsData.find(i => i.id === investigationId);
    if (!investigation) return null;

    return (
        <article className="bg-white min-h-screen pt-32 pb-24">
            {/* Back Button */}
            <div className="max-w-[1000px] mx-auto px-6 md:px-12 mb-12">
                <button
                    onClick={() => navigateToPage('researchDetail')}
                    className="group inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Back to Investigations</span>
                </button>
            </div>

            <div className="max-w-[1000px] mx-auto px-6 md:px-12">
                <header className="mb-16 border-b border-gray-200 pb-12">
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-6">
                        Idea / Investigation
                    </p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight leading-[1.1] mb-8">
                        {investigation.title}
                    </h1>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                        {investigation.date}
                    </p>
                </header>

                {/* Hero Image */}
                <div className="w-full aspect-[16/9] bg-gray-100 mb-16 overflow-hidden">
                    <img
                        src={investigation.image}
                        alt={investigation.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="prose prose-lg prose-gray font-light text-gray-600 max-w-none space-y-8">
                    {investigation.content.map((paragraph, idx) => (
                        <p key={idx} className={idx === 0 ? "text-2xl leading-relaxed text-gray-900 mb-12" : ""}>
                            {paragraph}
                        </p>
                    ))}
                </div>
            </div>
        </article>
    );
}