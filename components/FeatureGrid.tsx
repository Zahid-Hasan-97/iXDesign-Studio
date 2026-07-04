'use client';

import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface FeaturedGridProps {
    onProjectClick: (id: string) => void;
    // Optional prop in case you want to route from this component later
    navigateToPage?: (page: string) => void;
}

export default function FeaturedGrid({ onProjectClick, navigateToPage }: FeaturedGridProps) {
    const features = [
        {
            id: '1',
            title: "The Modernist Art Gallery",
            category: "Civic / Cultural",
            // Using the iXD studio image you provided previously
            image: "https://ixdesign.studio/wp-content/uploads/2023/05/home-year-winner-is-market.jpg",
            span: "md:col-span-1 lg:col-span-7",
            aspect: "aspect-[4/3] md:aspect-[16/9]",
            marginTop: "mt-0"
        },
        {
            id: '2',
            title: "Hotel Saint Augustine",
            category: "Hospitality",
            // Using the iXD studio image you provided previously
            image: "https://ixdesign.studio/wp-content/uploads/2023/05/michael-demarco-oB0r-2a1QfE-unsplash-scaled-1-1300x1300.jpg",
            span: "md:col-span-1 lg:col-span-4 lg:col-start-9",
            aspect: "aspect-[3/4] md:aspect-[4/5]",
            marginTop: "lg:mt-40"
        },
        {
            id: '5',
            title: "River Bend Residence",
            category: "Residential",
            image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            span: "md:col-span-1 lg:col-span-5",
            aspect: "aspect-[4/5]",
            marginTop: "lg:-mt-32"
        },
        {
            id: '10',
            title: "Delaware Botanic Garden",
            category: "Parks & Gardens",
            // Using the iXD studio image you provided previously
            image: "https://ixdesign.studio/wp-content/uploads/2023/05/ancient-column-pedestal-isolated-museum-piece-background-greek-man-stone-statue-3d-render-1-1300x1280.jpg",
            span: "md:col-span-1 lg:col-span-6 lg:col-start-7",
            aspect: "aspect-[16/9]",
            marginTop: "lg:mt-12"
        }
    ];

    const stats = [
        { label: "Years of Excellence", value: "15+" },
        { label: "Completed Projects", value: "120+" },
        { label: "Industry Awards", value: "45+" },
        { label: "Global Offices", value: "3" },
    ];

    return (
        <div className="w-full bg-white">

            {/* 1. Studio Introduction Section */}
            <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1600px] mx-auto border-b border-gray-200">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    <div className="lg:col-span-3">
                        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500">
                            Who We Are
                        </p>
                    </div>
                    <div className="lg:col-span-9">
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-gray-900 leading-[1.2] max-w-5xl">
                            We are a multidisciplinary design studio committed to crafting <span className="italic text-gray-400">innovative</span>, <span className="italic text-gray-400">sustainable</span>, and <span className="italic text-gray-400">collaborative</span> architectural solutions for a better world.
                        </h2>
                        <div className="mt-12">
                            <button
                                onClick={() => navigateToPage ? navigateToPage('service') : null}
                                className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all"
                            >
                                <span>Discover Our Service</span>
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* 1.5. History, Mission, Vision Narrative */}
            <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1600px] mx-auto border-b border-gray-200 space-y-32">

                {/* Section 1 - History (Image Left | Text Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
                            alt="Our History"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <h2 className="text-sm uppercase tracking-widest font-semibold text-gray-400 mb-6">Our History</h2>
                        <p className="text-2xl md:text-3xl font-light text-gray-900 leading-snug mb-8">
                            Founded in 2020 in Texas, USA, iXDesign Studio began with a clear purpose — to create meaningful architecture that serves communities within and around the DFW area.
                        </p>
                        <div className="space-y-6 text-lg font-light text-gray-600 leading-relaxed">
                            <p>In a short span of time, iXD has contributed to the design of Commercial, Residential, and Non-Profit buildings, along with interior finish-outs and site development projects.</p>
                            <p>Our journey has been driven by innovation, research-backed expertise, and a commitment to delivering thoughtful architectural solutions.</p>
                        </div>
                    </div>
                </div>

                {/* Section 2 - Mission (Text Left | Image Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <div className="order-2 lg:order-1 flex flex-col justify-center">
                        <h2 className="text-sm uppercase tracking-widest font-semibold text-gray-400 mb-6">Our Mission</h2>
                        <p className="text-2xl md:text-3xl font-light text-gray-900 leading-snug mb-8">
                            Our mission is to design spaces that are not only visually compelling but also functional and environmentally responsible.
                        </p>
                        <div className="space-y-6 text-lg font-light text-gray-600 leading-relaxed">
                            <p>We believe architecture should enhance daily life while respecting its surrounding context. Through collaboration and detailed planning, we ensure that every project reflects our client’s vision while maintaining practicality and sustainability.</p>
                        </div>
                    </div>
                    <div className="order-1 lg:order-2 aspect-[4/3] bg-gray-100 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
                            alt="Our Mission"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                        />
                    </div>
                </div>

                {/* Section 3 - Vision (Image Left | Text Right) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                            alt="Our Vision"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <h2 className="text-sm uppercase tracking-widest font-semibold text-gray-400 mb-6">Our Vision</h2>
                        <p className="text-2xl md:text-3xl font-light text-gray-900 leading-snug mb-8">
                            Our vision is to become a trusted architectural partner known for innovative thinking and timeless design.
                        </p>
                        <div className="space-y-6 text-lg font-light text-gray-600 leading-relaxed">
                            <p>We aspire to shape environments that inspire people, strengthen communities, and leave a lasting impact.</p>
                            <p>By blending creativity, technical expertise, and client-focused solutions, we aim to continuously redefine what modern architecture can achieve.</p>
                        </div>
                    </div>
                </div>

            </section>

            {/* 2. Selected Works Grid */}
            <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1600px] mx-auto">
                <div className="flex justify-between items-end mb-16 md:mb-24">
                    <h2 className="text-4xl md:text-5xl font-light text-gray-900">Selected Works</h2>
                    <button
                        onClick={() => navigateToPage ? navigateToPage('projects') : null}
                        className="hidden md:inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 hover:text-gray-900 transition-colors"
                    >
                        <span>View All Projects</span>
                        <ArrowRight size={14} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-16 lg:gap-y-24 gap-x-8 lg:gap-x-12 items-start">
                    {features.map((item) => (
                        <article
                            key={item.id}
                            onClick={() => onProjectClick(item.id)}
                            className={`${item.span} ${item.marginTop} group cursor-pointer flex flex-col`}
                        >
                            <div className={`overflow-hidden mb-6 md:mb-8 w-full relative bg-gray-100 ${item.aspect}`}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-[1.03]"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                            </div>
                            <div className="flex-grow flex flex-col justify-start">
                                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3 md:mb-4">
                                    {item.category}
                                </p>
                                <div className="flex justify-between items-start">
                                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-light leading-snug text-gray-900 group-hover:text-gray-500 transition-colors pr-4">
                                        {item.title}
                                    </h3>
                                    <ArrowUpRight size={28} strokeWidth={1} className="text-gray-300 group-hover:text-gray-900 transition-colors flex-shrink-0 mt-1" />
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Mobile View All Projects Button */}
                <div className="mt-16 text-center md:hidden border-t border-gray-200 pt-12">
                    <button
                        onClick={() => navigateToPage ? navigateToPage('projects') : null}
                        className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1"
                    >
                        <span>View All Projects</span>
                        <ArrowRight size={14} />
                    </button>
                </div>
            </section>

            {/* 3. Expertise / Services Preview (Dark Section) */}
            <section className="bg-[#151515] text-white py-24 md:py-32 px-6 md:px-12">
                <div className="max-w-[1600px] mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8 border-b border-gray-800 pb-8">
                        <h2 className="text-4xl md:text-5xl font-light">Our Expertise</h2>
                        <button
                            onClick={() => navigateToPage ? navigateToPage('service') : null}
                            className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-400 hover:text-white transition-colors"
                        >
                            <span>Explore All Services</span>
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
                        <div
                            className="group cursor-pointer flex flex-col border-t border-gray-800 pt-8 md:border-t-0 md:pt-0"
                            onClick={() => navigateToPage ? navigateToPage('services') : null}
                        >
                            <h3 className="text-2xl font-light mb-4 text-white group-hover:text-[#8c7335] transition-colors">Architecture</h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">
                                Creating compelling spaces that respond to the culture and climate of their unique place, balancing aesthetics with rigorous environmental performance.
                            </p>
                            <ArrowUpRight size={24} strokeWidth={1} className="text-gray-600 group-hover:text-white transition-colors" />
                        </div>

                        <div
                            className="group cursor-pointer flex flex-col border-t border-gray-800 pt-8 md:border-t-0 md:pt-0"
                            onClick={() => navigateToPage ? navigateToPage('services') : null}
                        >
                            <h3 className="text-2xl font-light mb-4 text-white group-hover:text-[#8c7335] transition-colors">Interior Design</h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">
                                Seamlessly integrating interiors with architecture, focusing on materiality, natural light, and the holistic well-being of the inhabitants.
                            </p>
                            <ArrowUpRight size={24} strokeWidth={1} className="text-gray-600 group-hover:text-white transition-colors" />
                        </div>

                        <div
                            className="group cursor-pointer flex flex-col border-t border-gray-800 pt-8 md:border-t-0 md:pt-0"
                            onClick={() => navigateToPage ? navigateToPage('services') : null}
                        >
                            <h3 className="text-2xl font-light mb-4 text-white group-hover:text-[#8c7335] transition-colors">Urban Planning</h3>
                            <p className="text-gray-400 font-light leading-relaxed mb-8 flex-grow">
                                Master planning and civic design that fosters community connection, promotes pedestrian-friendly environments, and revitalizes urban cores.
                            </p>
                            <ArrowUpRight size={24} strokeWidth={1} className="text-gray-600 group-hover:text-white transition-colors" />
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Studio Metrics */}
            <section className="py-20 md:py-24 px-6 md:px-12 max-w-[1600px] mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
                    {stats.map((stat, idx) => (
                        <div key={idx} className={`flex flex-col ${idx !== 0 ? 'md:border-l md:border-gray-200 md:pl-12' : ''}`}>
                            <span className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-900 mb-2">{stat.value}</span>
                            <span className="text-xs uppercase tracking-[0.15em] font-semibold text-gray-500">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}