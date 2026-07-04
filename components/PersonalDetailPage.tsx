'use client';

import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { peopleData, projectsData } from '../data/index';

interface PersonDetailProps {
    personId: string;
    onProjectClick: (id: string) => void;
    onBack: () => void;
}

export default function PersonDetailPage({ personId, onProjectClick, onBack }: PersonDetailProps) {
    const person = peopleData.find(p => p.id === personId);
    if (!person) return null;

    const relatedProjectsData = projectsData.filter(proj => person.relatedProjects.includes(proj.id));

    return (
        <div className="bg-white min-h-screen pt-32 pb-24">
            <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-12">
                <button onClick={onBack} className="group inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-gray-500 hover:text-gray-900 transition-colors">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span>Back to People</span>
                </button>
            </div>

            <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                    <div className="lg:col-span-5">
                        <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden w-full">
                            <img src={person.image} alt={person.name} className="w-full h-full object-cover grayscale-[10%]" />
                        </div>
                    </div>
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-2 tracking-tight">{person.name}</h1>
                        <p className="text-sm uppercase tracking-[0.2em] font-bold text-gray-500 mb-8 border-b border-gray-200 pb-8 inline-block max-w-xl">{person.title}</p>
                        <div className="space-y-6 text-lg font-light text-gray-600 leading-relaxed max-w-3xl mb-12">
                            {person.bio.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
                        </div>
                        <a href={`mailto:${person.email}`} className="inline-flex items-center justify-center space-x-3 border border-gray-900 px-8 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300 w-fit">
                            <Mail size={16} />
                            <span>Contact {person.name.split(' ')[0]}</span>
                        </a>
                    </div>
                </div>
            </div>

            {relatedProjectsData.length > 0 && (
                <div className="bg-[#f4f4ef] py-24 md:py-32">
                    <div className="max-w-[1600px] mx-auto px-6 md:px-12">
                        <div className="mb-16">
                            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-4">Portfolio</p>
                            <h2 className="text-4xl md:text-5xl font-light text-gray-900">Projects</h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16">
                            {relatedProjectsData.map((project) => (
                                <article key={project.id} className="group cursor-pointer flex flex-col" onClick={() => onProjectClick(project.id)}>
                                    <div className="relative overflow-hidden aspect-[4/5] bg-white mb-6">
                                        <img src={project.image} alt={project.title} className="object-cover w-full h-full transition-transform duration-[1.5s] ease-out group-hover:scale-[1.03]" />
                                    </div>
                                    <div className="flex flex-col flex-grow">
                                        <h3 className="text-xl font-light text-gray-900 leading-snug group-hover:text-gray-500 transition-colors">{project.title}</h3>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}