'use client';

import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Page } from '../types';
import { investigationsData } from '../data/index';

interface ResearchDetailProps {
    navigateToPage: (page: Page) => void;
    onInvestigationClick: (id: string) => void;
}

export default function ResearchDetailPage({ navigateToPage, onInvestigationClick }: ResearchDetailProps) {
    return (
        <article className="bg-white min-h-screen pt-32 pb-24">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">

                    {/* Main Article Content */}
                    <div className="lg:col-span-8 flex flex-col">
                        <header className="mb-16">
                            <button
                                onClick={() => navigateToPage('ideas')}
                                className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-8 hover:text-gray-900 transition-colors"
                            >
                                Ideas
                            </button>
                            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-[1.1] mb-8">
                                Investigations & Research
                            </h1>
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
                                February 16, 2026
                            </p>
                        </header>

                        {/* Featured Image */}
                        <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-gray-100 mb-16 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
                                alt="Research and Development Office"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        <div className="space-y-8 text-lg md:text-xl font-light text-gray-600 leading-relaxed max-w-3xl">
                            <p className="text-2xl md:text-3xl font-light text-gray-900 leading-snug mb-12">
                                Investigations, iXDesign Studio's Research & Development program, invites individuals and teams across the firm, regardless of discipline or experience level, to propose independent research projects that contribute to our firm's collective knowledge.
                            </p>

                            <p>
                                We apply learning from inside and outside our professional experience toward the goal of better integrating design and sustainability. Fundamentally, we ask questions and try our best to answer them. We believe designing spaces that address the needs of our society and our planet requires a wide span of knowledge.
                            </p>

                            <p>
                                Our hope is that this growing body of work serves as a resource to the broader design community while instigating further questions and collaborations and helping raise the salience of scientific knowledge within our industry.
                            </p>

                            {/* Blockquote feature */}
                            <div className="my-16 py-12 border-y border-gray-200">
                                <blockquote className="text-2xl md:text-4xl font-light text-gray-900 leading-snug mb-8 not-italic">
                                    "What really makes iXDesign Studio's Investigations unique is that it provides an opportunity for anyone in the office to explore their interests and, in so doing, deepen our understanding of the ever-evolving role the built environment plays in addressing the needs of our society and planet."
                                </blockquote>
                                <cite className="text-xs font-bold uppercase tracking-widest text-gray-500 not-italic block">
                                    Tenna Florian <br /><span className="font-light tracking-normal text-gray-400 normal-case mt-1 inline-block">iXDesign Studio Partner</span>
                                </cite>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-light text-gray-900 mt-16 mb-8">Collaborating with Researchers</h2>
                            <p>
                                Design profoundly shapes environmental outcomes and human behavior. In collaboration with Dr. Erin Hamilton of the University of Wisconsin-Madison, iXDesign Studio participated in a post-occupancy study comparing two LEED-certified buildings at the Universities at Shady Grove campus to understand how occupants perceive sustainability.
                            </p>
                            <p>
                                The research found that biophilic design—exemplified in the Biomedical Sciences and Engineering Building at the Universities at Shady Grove—heightens environmental awareness, strengthens physical and psychological well-being, and fosters environmentally responsible behaviors. These findings, published in a special issue of Sustainability, underscore the power of visible, sensory design elements to make sustainability not only measurable, but also meaningful and intuitive in daily life.
                            </p>

                            <div className="mt-12">
                                <a href="#" className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
                                    <span>Research Collaboration: “If Green Walls Could Talk”</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar: Published Investigations with Photos */}
                    <div className="lg:col-span-4 mt-16 lg:mt-0">
                        <div className="sticky top-32">
                            <h3 className="text-xl font-light text-gray-900 mb-8 border-b border-gray-900 pb-4">Published Investigations</h3>
                            <div className="flex flex-col gap-10">
                                {investigationsData.map((inv) => (
                                    <div
                                        key={inv.id}
                                        className="group flex flex-col cursor-pointer"
                                        onClick={() => onInvestigationClick(inv.id)}
                                    >
                                        <div className="w-full aspect-[4/3] bg-gray-100 mb-4 overflow-hidden">
                                            <img
                                                src={inv.image}
                                                alt={inv.title}
                                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                                            />
                                        </div>
                                        <h4 className="text-lg font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">
                                            {inv.title}
                                        </h4>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom Navigation */}
                <div className="mt-32 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center text-xs uppercase tracking-widest font-semibold text-gray-500 gap-6">
                    <button onClick={() => navigateToPage('ideas')} className="group inline-flex items-center space-x-2 hover:text-gray-900 transition-colors opacity-50 cursor-not-allowed">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span>Previous Idea</span>
                    </button>
                    <button onClick={() => navigateToPage('ideas')} className="hover:text-gray-900 transition-colors border-b border-transparent hover:border-gray-900 pb-1">
                        All Ideas
                    </button>
                </div>
            </div>
        </article>
    );
}