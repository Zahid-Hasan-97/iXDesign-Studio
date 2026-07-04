'use client';

import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Page } from '../types';
import { investigationsData } from '../data/index';

interface IdeasPageProps {
    navigateToPage: (page: Page) => void;
    onInvestigationClick: (id: string) => void;
}

export default function IdeasPage({ navigateToPage, onInvestigationClick }: IdeasPageProps) {
    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            {/* Header */}
            <div className="px-6 md:px-12 max-w-[1600px] mx-auto z-20 mb-20 border-b border-gray-200 pb-16">
                <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none mb-16">
                    Ideas
                </h1>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    <div className="lg:col-span-6">
                        <p className="text-3xl md:text-4xl font-light text-gray-900 leading-snug">
                            Designing spaces that address the needs of our society and planet requires thoughtful investigation and knowledge sharing.
                        </p>
                    </div>
                    <div className="lg:col-span-6 flex items-end">
                        <p className="text-lg md:text-xl font-light text-gray-600 leading-relaxed">
                            As an industry leader, iXDesign Studio serves as a resource to the design community—sparking dialogue and generating strategies for helping solve the most pressing challenges of our time.
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Pillars */}
            <section className="px-6 md:px-12 max-w-[1600px] mx-auto mb-40">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-24">

                    {/* Pillar 1: Investigations */}
                    <div className="flex flex-col group cursor-pointer" onClick={() => navigateToPage('researchDetail')}>
                        <div className="w-full aspect-[4/3] bg-gray-100 mb-8 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=1200&q=80"
                                alt="Investigations and Research"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
                            />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 group-hover:text-gray-500 transition-colors">Investigations & Research</h2>
                        <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed mb-10 flex-grow">
                            We demonstrate impact through our in-house research program, Investigations. This initiative invites individuals and teams across the firm, regardless of discipline or experience, to propose independent research projects. By drawing on both internal and external expertise, we aim to better integrate design and sustainability.
                        </p>
                        <button
                            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 group-hover:text-gray-500 group-hover:border-gray-500 transition-all w-fit"
                        >
                            <span>Learn More</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Pillar 2: Health */}
                    <div className="flex flex-col group cursor-pointer" onClick={() => navigateToPage('researchDetail')}>
                        <div className="w-full aspect-[4/3] bg-gray-100 mb-8 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                                alt="Health and Wellness"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
                            />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 group-hover:text-gray-500 transition-colors">Health & Wellness</h2>
                        <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed mb-10 flex-grow">
                            One of the most powerful aspects of building and space design is the opportunity to improve the health and wellbeing of people. We seek to enhance connections to nature, improve air quality and ensure access to daylight, views and spatial choice to bolster productivity, physical health and psychological well-being.
                        </p>
                        <button className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 group-hover:text-gray-500 group-hover:border-gray-500 transition-all w-fit">
                            <span>Learn More</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Pillar 3: Carbon */}
                    <div className="flex flex-col group cursor-pointer" onClick={() => navigateToPage('researchDetail')}>
                        <div className="w-full aspect-[4/3] bg-gray-100 mb-8 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1200&q=80"
                                alt="Carbon Reduction"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
                            />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 group-hover:text-gray-500 transition-colors">Carbon Reduction & Resource Efficiency</h2>
                        <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed mb-10 flex-grow">
                            Buildings are responsible for more greenhouse gas emissions than any other industry. This presents a great challenge, but also a great opportunity. We design high-performing buildings that do more with less—that conserve water and other resources, use less energy and reduce operational and embodied carbon.
                        </p>
                        <button className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 group-hover:text-gray-500 group-hover:border-gray-500 transition-all w-fit">
                            <span>Learn More</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Pillar 4: Delivery */}
                    <div className="flex flex-col group cursor-pointer" onClick={() => navigateToPage('researchDetail')}>
                        <div className="w-full aspect-[4/3] bg-gray-100 mb-8 overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80"
                                alt="Innovative Delivery"
                                className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]"
                            />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-light text-gray-900 mb-6 group-hover:text-gray-500 transition-colors">Innovative Delivery</h2>
                        <p className="text-base md:text-lg font-light text-gray-600 leading-relaxed mb-10 flex-grow">
                            iXDesign Studio works extensively with a variety of builders to develop modular, prefabricated housing for a broader audience of clients. Working with collaborators, iXDesign Studio has brought innovative tools and processes to the market that provide more affordable and scalable options that help address the demand for housing.
                        </p>
                        <button className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 group-hover:text-gray-500 group-hover:border-gray-500 transition-all w-fit">
                            <span>Learn More</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                </div>
            </section>

            {/* Masonry Idea Feed */}
            <section className="bg-[#f4f4ef] py-32 px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto">
                    <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-20 border-b border-gray-300 pb-8">
                        We've got a lot of ideas
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-16">
                        {/* Column 1 */}
                        <div className="flex flex-col gap-y-16">
                            <article className="group cursor-pointer" onClick={() => onInvestigationClick('inv2')}>
                                <div className="aspect-[4/3] bg-gray-200 mb-6 overflow-hidden">
                                    <img src={investigationsData[1].image} alt="Idea" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                </div>
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">Investigation</p>
                                <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">Designing for a Changing Climate</h3>
                            </article>

                            <article className="group cursor-pointer" onClick={() => navigateToPage('news')}>
                                <div className="aspect-[4/5] bg-gray-200 mb-6 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80" alt="Idea" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                </div>
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">Press</p>
                                <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">Architect Magazine: The Future of Sustainability</h3>
                            </article>
                        </div>

                        {/* Column 2 (Staggered down) */}
                        <div className="flex flex-col gap-y-16 lg:mt-32">
                            <article className="group cursor-pointer" onClick={() => onInvestigationClick('inv1')}>
                                <div className="aspect-square bg-gray-200 mb-6 overflow-hidden">
                                    <img src={investigationsData[0].image} alt="Idea" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                </div>
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">Investigation</p>
                                <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">Neuroscience & Architecture</h3>
                            </article>

                            <article className="group cursor-pointer" onClick={() => onInvestigationClick('inv3')}>
                                <div className="aspect-[16/9] bg-gray-200 mb-6 overflow-hidden">
                                    <img src={investigationsData[2].image} alt="Idea" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                </div>
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">Investigation</p>
                                <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">Embodied Carbon & Building Lifecycles</h3>
                            </article>
                        </div>

                        {/* Column 3 (Slightly staggered) */}
                        <div className="flex flex-col gap-y-16 lg:mt-16">
                            <article className="group cursor-pointer" onClick={() => navigateToPage('researchDetail')}>
                                <div className="aspect-[3/4] bg-gray-200 mb-6 overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80" alt="Idea" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                </div>
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">Action Plan</p>
                                <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">iXDesign Studio's Design Performance Action Plan</h3>
                            </article>

                            <article className="group cursor-pointer" onClick={() => onInvestigationClick('inv4')}>
                                <div className="aspect-square bg-gray-200 mb-6 overflow-hidden">
                                    <img src={investigationsData[3].image} alt="Idea" className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" />
                                </div>
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">Investigation</p>
                                <h3 className="text-2xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">Solar Tracking Optimization</h3>
                            </article>
                        </div>
                    </div>
                </div>
            </section>

            {/* Books Section */}
            <section className="py-32 px-6 md:px-12 max-w-[1600px] mx-auto border-t border-gray-200 mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-3">
                        <h2 className="text-4xl font-light text-gray-900 mb-6">Books</h2>
                        <p className="text-lg font-light text-gray-600 leading-relaxed">
                            iXDesign Studio has five monographs in print and new publications that we continuously collaborate on across our industry.
                        </p>
                    </div>

                    <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {/* Book 1 */}
                        <div className="flex flex-col group cursor-pointer">
                            <div className="aspect-[3/4] bg-gray-100 mb-6 overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 relative">
                                <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80" alt="Book cover" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
                            </div>
                            <h3 className="text-sm font-medium text-gray-900 mb-1">iXDesign Studio: Buildings & Landscapes</h3>
                        </div>

                        {/* Book 2 */}
                        <div className="flex flex-col group cursor-pointer">
                            <div className="aspect-[3/4] bg-gray-100 mb-6 overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 relative">
                                <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=600&q=80" alt="Book cover" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
                            </div>
                            <h3 className="text-sm font-medium text-gray-900 mb-1">iXDesign Studio Houses: Embracing the Landscape</h3>
                        </div>

                        {/* Book 3 */}
                        <div className="flex flex-col group cursor-pointer">
                            <div className="aspect-[3/4] bg-gray-100 mb-6 overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 relative">
                                <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80" alt="Book cover" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
                            </div>
                            <h3 className="text-sm font-medium text-gray-900 mb-1">Nature, Place, Craft, Restraint</h3>
                        </div>

                        {/* Book 4 */}
                        <div className="flex flex-col group cursor-pointer">
                            <div className="aspect-[3/4] bg-gray-100 mb-6 overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-500 relative">
                                <img src="https://images.unsplash.com/photo-1618666012174-83b441c0bc76?auto=format&fit=crop&w=600&q=80" alt="Book cover" className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500" />
                            </div>
                            <h3 className="text-sm font-medium text-gray-900 mb-1">Notes from the Field</h3>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}