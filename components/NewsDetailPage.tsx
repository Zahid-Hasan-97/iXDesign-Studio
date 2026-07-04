'use client';

import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Page } from '../types';
import { newsData } from '../data/index';

interface NewsDetailProps {
    newsId: string;
    navigateToPage: (page: Page) => void;
    onNavigateNews: (id: string) => void;
}

export default function NewsDetailPage({ newsId, navigateToPage, onNavigateNews }: NewsDetailProps) {
    const currentIndex = newsData.findIndex(n => n.id === newsId);
    const news = newsData[currentIndex];

    if (!news) return null;

    const prevNews = currentIndex > 0 ? newsData[currentIndex - 1] : null;
    const nextNews = currentIndex < newsData.length - 1 ? newsData[currentIndex + 1] : null;

    return (
        <article className="bg-white min-h-screen pt-32 pb-24">
            <div className="max-w-[1000px] mx-auto px-6 md:px-12">
                <header className="mb-16">
                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-6">
                        News / {news.category}
                    </p>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 tracking-tight leading-[1.1] mb-8">
                        {news.title}
                    </h1>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                        {news.date}
                    </p>
                </header>

                {/* Hero Image */}
                <div className="w-full aspect-[16/9] bg-gray-100 mb-16 overflow-hidden">
                    <img
                        src={news.image}
                        alt={news.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Content */}
                <div className="prose prose-lg prose-gray font-light text-gray-600 max-w-none space-y-8">
                    {news.content.map((paragraph, idx) => (
                        <p key={idx} className={idx === 0 ? "text-2xl leading-relaxed text-gray-900 mb-12" : ""}>
                            {paragraph}
                        </p>
                    ))}
                </div>

                {/* Prev / All / Next Footer Navigation */}
                <div className="flex flex-col sm:flex-row justify-between items-center mt-32 pt-8 border-t border-gray-200 text-xs uppercase tracking-widest font-semibold text-gray-500 gap-6">
                    <div className="flex-1 flex justify-start w-full">
                        {prevNews && (
                            <button onClick={() => onNavigateNews(prevNews.id)} className="group inline-flex items-center space-x-2 hover:text-gray-900 transition-colors">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                <span>Previous Post</span>
                            </button>
                        )}
                    </div>

                    <button onClick={() => navigateToPage('news')} className="hover:text-gray-900 transition-colors border-b border-transparent hover:border-gray-900 pb-1 flex-shrink-0">
                        All News
                    </button>

                    <div className="flex-1 flex justify-end w-full">
                        {nextNews && (
                            <button onClick={() => onNavigateNews(nextNews.id)} className="group inline-flex items-center space-x-2 hover:text-gray-900 transition-colors">
                                <span>Next Post</span>
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        )}
                    </div>
                </div>

            </div>
        </article>
    );
}