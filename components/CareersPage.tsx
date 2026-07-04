'use client';

import React, { JSX, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function CareersPage(): JSX.Element {
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    const jobs = [
        { title: 'Designer (Boston)', location: 'Boston, MA', desc: 'iXDesign Studio Architects, a nationally recognized architectural design firm, has an immediate opening for a Designer to join us in Boston, MA. We are seeking self-starting individuals who share our passion for creating exceptional work within a collaborative, design-driven environment.' },
        { title: 'Intermediate Designer', location: 'San Antonio, TX', desc: 'iXDesign Studio Architects is a nationally recognized architectural design firm with immediate opportunities for Intermediate Designers/Architects in our San Antonio studio. We\'re seeking proactive, curious designers who are eager to contribute to meaningful work.' },
        { title: 'Entry Level Designer', location: 'San Antonio & Austin, TX', desc: 'iXDesign Studio Architects, a nationally recognized architectural design firm, has immediate openings for Designers to join our studios in San Antonio and Austin, Texas.' },
        { title: 'Urban Design Lead', location: 'Austin, TX', desc: 'iXDesign Studio Architects is looking for a collaborative and talented Urban Design Lead to join our urban design and planning studio in our Austin office. Our work seeks to balance the art and science of urban design, architecture, and interiors.' },
        { title: 'Internships', location: 'Multiple', desc: 'Our internship program is designed to provide students with a practical and immersive experience in architecture. Interns will work directly with project teams, assisting with tasks such as developing schematic design presentations, building virtual and physical models, and preparing construction documents in Revit.' }
    ];

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white">
            <div className="px-6 md:px-12 max-w-[1600px] mx-auto z-20 mb-20">
                <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none mb-16 border-b border-gray-200 pb-16">
                    Careers
                </h1>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-32">
                    <div className="lg:col-span-4">
                        <h2 className="text-3xl lg:text-4xl font-light text-gray-900">
                            Join Our Team
                        </h2>
                    </div>
                    <div className="lg:col-span-8">
                        <p className="text-lg md:text-xl font-light text-gray-600 leading-relaxed mb-6">
                            Since our founding in San Antonio in 1984, iXDesign Studio has designed buildings that respond to the culture and climate of each unique place. In collaboration with our clients, we create buildings that are tactile and modern, environmentally responsible and authentic, artful and crafted.
                        </p>
                        <p className="text-lg md:text-xl font-light text-gray-600 leading-relaxed mb-6">
                            iXDesign Studio has received wide critical acclaim with more than 400 international, national and regional awards. In 2019, we were recognized by ARCHITECT Magazine as the top firm in the U.S. in their annual ARCHITECT 50 ranking. The American Institute of Architects honored us with its prestigious Firm of the Year Award in 2004; Fast Company named us one of the “Ten Most Innovative Architecture Firms in the World” in 2016.
                        </p>
                        <p className="text-lg md:text-xl font-light text-gray-600 leading-relaxed">
                            As architects, teachers, environmental stewards and community advocates, we strive to elevate the public's appreciation of architecture and foster the education of the next generation of architects.
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-200">
                    {jobs.map((job, idx) => {
                        const isExpanded = expandedIndex === idx;
                        return (
                            <div
                                key={idx}
                                className="py-10 border-b border-gray-200 flex flex-col group hover:bg-gray-50 transition-colors -mx-6 px-6 md:-mx-12 md:px-12 cursor-pointer"
                                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                            >
                                <div className="flex justify-between items-center w-full">
                                    <h3 className="text-2xl md:text-3xl font-light text-gray-900 group-hover:text-gray-500 transition-colors">
                                        {job.title}
                                    </h3>
                                    <ChevronDown size={24} className={`text-gray-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                                </div>

                                {/* Accordion Content */}
                                <div
                                    className={`grid grid-cols-1 lg:grid-cols-12 gap-12 overflow-hidden transition-all duration-500 ${isExpanded ? 'max-h-[1000px] opacity-100 pt-10' : 'max-h-0 opacity-0 pt-0'}`}
                                >
                                    <div className="lg:col-span-4">
                                        <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">{job.location}</p>
                                    </div>
                                    <div className="lg:col-span-8 flex flex-col items-start">
                                        <p className="text-lg font-light text-gray-600 leading-relaxed mb-8">{job.desc}</p>
                                        <button className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
                                            <span>Download for {job.title}</span>
                                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}