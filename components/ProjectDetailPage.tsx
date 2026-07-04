'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { projectsData } from '../data';

interface ProjectDetailProps {
    projectId: string;
    onNextProject: () => void;
}

export default function ProjectDetailPage({ projectId, onNextProject }: ProjectDetailProps) {
    const project = projectsData.find(p => p.id === projectId);

    if (!project) return null;

    const description = project.description || [
        'A deep connection to the land and a commitment to sustainable, high-performance architecture define this unique project. Employing local materials and responsive design strategies, the space naturally integrates with its surrounding environment.',
        'Careful attention to scale, proportion, and natural light creates interiors that are both expansive and intimate, designed to foster community and well-being.'
    ];

    const gallery = project.gallery || [
        project.image,
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80'
    ];

    return (
        <article className="w-full bg-white">
            <div className="relative w-full h-[70vh] md:h-screen overflow-hidden bg-gray-900">
                <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover animate-[image-pan_20s_ease-in-out_infinite_alternate]" />
                <div className="absolute inset-0 bg-black/20" />
            </div>

            <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-20 md:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    <div className="lg:col-span-8 flex flex-col">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-[1.1] mb-6">{project.title}</h1>
                        {project.location && <p className="text-lg md:text-xl font-medium text-gray-500 mb-12 uppercase tracking-widest">{project.location}</p>}
                        <div className="space-y-8 text-lg md:text-xl font-light text-gray-600 leading-relaxed max-w-3xl">
                            {description.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
                        </div>
                    </div>

                    <div className="lg:col-span-4">
                        <div className="sticky top-32 border-t border-gray-200 pt-8">
                            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-gray-900 mb-8">Project Details</h3>
                            <dl className="space-y-6">
                                {project.projectType && <div className="flex flex-col"><dt className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-1">Project Type</dt><dd className="text-base text-gray-900">{project.projectType}</dd></div>}
                                {project.service && <div className="flex flex-col"><dt className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-1">Service</dt><dd className="text-base text-gray-900">{project.service}</dd></div>}
                                {project.geography && <div className="flex flex-col"><dt className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-1">Geography</dt><dd className="text-base text-gray-900">{project.geography}</dd></div>}
                                {project.innovation && <div className="flex flex-col"><dt className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-1">Innovation</dt><dd className="text-base text-gray-900">{project.innovation}</dd></div>}
                                {project.size && <div className="flex flex-col"><dt className="text-xs uppercase tracking-widest font-semibold text-gray-400 mb-1">Size</dt><dd className="text-base text-gray-900">{project.size}</dd></div>}
                            </dl>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full pb-20 md:pb-32 space-y-4 md:space-y-8 px-4 md:px-8 max-w-[2000px] mx-auto">
                {gallery[0] && <div className="w-full h-[50vh] md:h-[80vh] bg-gray-100 overflow-hidden"><img src={gallery[0]} alt="Project detail" className="w-full h-full object-cover" /></div>}
                {(gallery[1] || gallery[2]) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                        {gallery[1] && <div className="w-full h-[50vh] md:h-[70vh] bg-gray-100 overflow-hidden"><img src={gallery[1]} alt="Project detail" className="w-full h-full object-cover" /></div>}
                        {gallery[2] && <div className="w-full h-[50vh] md:h-[70vh] bg-gray-100 overflow-hidden"><img src={gallery[2]} alt="Project detail" className="w-full h-full object-cover" /></div>}
                    </div>
                )}
                {gallery[3] && <div className="w-full h-[50vh] md:h-[90vh] bg-gray-100 overflow-hidden"><img src={gallery[3]} alt="Project detail" className="w-full h-full object-cover" /></div>}
            </div>

            <button onClick={onNextProject} className="w-full bg-[#f4f4ef] py-24 md:py-32 flex flex-col items-center justify-center group cursor-pointer transition-colors hover:bg-[#e9e9e3]">
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-6">Next Project</p>
                <div className="flex items-center space-x-6">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-gray-900 group-hover:text-gray-500 transition-colors">View Portfolio</h2>
                    <div className="w-12 h-12 rounded-full border border-gray-900 flex items-center justify-center group-hover:bg-gray-900 group-hover:text-white transition-all duration-300">
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </button>
            <style dangerouslySetInnerHTML={{ __html: `@keyframes image-pan { 0% { transform: scale(1.05) translate(0, 0); } 100% { transform: scale(1.05) translate(-1%, 1%); } }` }} />
        </article>
    );
}