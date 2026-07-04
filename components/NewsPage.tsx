'use client';

import React, { JSX, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { newsData } from '../data';

interface NewsPageProps {
    onNewsClick: (id: string) => void;
}

export default function NewsPage({ onNewsClick }: NewsPageProps): JSX.Element {
    const [activeFilter, setActiveFilter] = useState<string>('All');

    const filters = ['All', 'News', 'Press', 'Awards', 'Events'];

    const filteredNews = activeFilter === 'All'
        ? newsData
        : newsData.filter(item => item.category === activeFilter);

    // We split the filtered items into 3 columns for the masonry effect
    const col1 = filteredNews.filter((_, i) => i % 3 === 0);
    const col2 = filteredNews.filter((_, i) => i % 3 === 1);
    const col3 = filteredNews.filter((_, i) => i % 3 === 2);

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="px-6 md:px-12 max-w-[1600px] mx-auto z-20 mb-16">
                <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none mb-12">
                    News
                </h1>

                <div className="flex flex-wrap gap-x-8 gap-y-4 w-full border-b border-gray-200 pb-4">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`text-xs uppercase tracking-[0.2em] font-semibold transition-colors ${activeFilter === filter
                                    ? 'text-gray-900 border-b border-gray-900 pb-2'
                                    : 'text-gray-400 hover:text-gray-900 pb-2 border-b border-transparent'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-6 md:px-12 max-w-[1600px] mx-auto">

                {filteredNews.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-16 animate-in fade-in duration-500">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-y-16">
                            {col1.map(item => (
                                <article key={item.id} className="group cursor-pointer" onClick={() => onNewsClick(item.id)}>
                                    <div className={`${item.aspect} bg-gray-200 mb-6 overflow-hidden`}>
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                    </div>
                                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">{item.category}</p>
                                    <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">{item.title}</h3>
                                </article>
                            ))}
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col gap-y-16 lg:mt-32">
                            {col2.map((item, idx) => (
                                <React.Fragment key={item.id}>
                                    <article className="group cursor-pointer" onClick={() => onNewsClick(item.id)}>
                                        <div className={`${item.aspect} bg-gray-200 mb-6 overflow-hidden`}>
                                            <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                        </div>
                                        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">{item.category}</p>
                                        <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">{item.title}</h3>
                                    </article>

                                    {/* Insert blockquote dynamically after the first item in col 2 if viewing 'All' */}
                                    {idx === 0 && activeFilter === 'All' && (
                                        <div className="my-8 py-12 px-8 bg-[#f4f4ef] flex flex-col justify-center border-l-4 border-gray-900">
                                            <blockquote className="text-xl md:text-2xl font-light text-gray-900 leading-snug mb-6">
                                                "In addition to having a stellar reputation for sustainability, the firm's a thought leader, creating a movement towards regionalism, sustainability, and incorporating landscaping."
                                            </blockquote>
                                            <cite className="text-xs font-semibold uppercase tracking-widest text-gray-500 not-italic">
                                                —Steve Radom, The Architect's Newspaper
                                            </cite>
                                        </div>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        {/* Column 3 */}
                        <div className="flex flex-col gap-y-16 lg:mt-16">
                            {col3.map(item => (
                                <article key={item.id} className="group cursor-pointer" onClick={() => onNewsClick(item.id)}>
                                    <div className={`${item.aspect} bg-gray-200 mb-6 overflow-hidden`}>
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                    </div>
                                    <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">{item.category}</p>
                                    <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">{item.title}</h3>
                                </article>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="py-32 flex flex-col items-center justify-center text-center bg-[#f4f4ef]">
                        <p className="text-2xl font-light text-gray-900 mb-6">No news articles found in this category.</p>
                        <button onClick={() => setActiveFilter('All')} className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold hover:text-gray-500 transition-colors border-b border-gray-900 pb-1">
                            View All News
                        </button>
                    </div>
                )}

                {/* Pagination */}
                {filteredNews.length > 0 && (
                    <div className="mt-24 pt-12 border-t border-gray-200 flex justify-center items-center space-x-6 text-sm font-semibold text-gray-500">
                        <span className="text-gray-900 border-b border-gray-900 pb-1">1</span>
                        <span className="hover:text-gray-900 cursor-pointer transition-colors">2</span>
                        <span className="hover:text-gray-900 cursor-pointer transition-colors">3</span>
                        <span>...</span>
                        <span className="hover:text-gray-900 cursor-pointer transition-colors">5</span>
                        <button className="hover:text-gray-900 transition-colors uppercase tracking-widest text-xs ml-4 group inline-flex items-center space-x-1">
                            <span>Next</span>
                            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}