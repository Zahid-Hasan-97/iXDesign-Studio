'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Page } from '../types';

interface ServicePageProps {
    navigateToPage: (page: Page) => void;
}

// Extracted Data
export const servicesPageData = {
    hero: {
        title: "Our Services",
        subtitle: "Collaborative, innovative, and sustainable architectural design solutions for a better world.",
    },
    coreServices: [
        {
            id: "construction-administration",
            title: "Construction Administration",
            description: "Construction administration services are a crucial component of any construction project, ensuring the project is completed according to specifications, on time, and within budget."
        },
        {
            id: "post-occupancy-evaluation",
            title: "Post-Occupancy Evaluation",
            description: "Occupancy services help clients effectively occupy new spaces and ensure they are functional, practical, and successful after project completion."
        },
        {
            id: "project-management",
            title: "Project Management",
            description: "Project management involves planning, organizing, and executing projects efficiently and effectively, ensuring they are completed on time, within budget, and to the client's satisfaction."
        },
        {
            id: "feasibility-studies",
            title: "Feasibility Studies",
            description: ""
        }
    ],
    additionalServices: [
        {
            id: "permitting-and-approvals",
            title: "Permitting and Approvals",
            description: "Permitting and approvals ensure that designs comply with all applicable codes and regulatory requirements to proceed with construction smoothly."
        },
        {
            id: "construction-documents",
            title: "Construction Documents",
            description: "Construction documents provide detailed design information required for construction and serve as a communication tool between the design and construction teams."
        },
        {
            id: "bidding-and-negotiation",
            title: "Bidding and Negotiation",
            description: "Bidding and negotiation services help clients obtain competitive bids from contractors and negotiate contracts that meet budget and quality expectations."
        },
        {
            id: "conceptual-design",
            title: "Conceptual Design",
            description: ""
        }
    ],
    generalDescription: "Collaborative, innovative, and sustainable architectural design solutions for a better world."
};

// Provided Images mapped to the 3 main services
const serviceImages = [
    "https://ixdesign.studio/wp-content/uploads/2023/05/home-year-winner-is-market.jpg",
    "https://ixdesign.studio/wp-content/uploads/2023/05/michael-demarco-oB0r-2a1QfE-unsplash-scaled-1-1300x1300.jpg",
    "https://ixdesign.studio/wp-content/uploads/2023/05/ancient-column-pedestal-isolated-museum-piece-background-greek-man-stone-statue-3d-render-1-1300x1280.jpg"
];

// Navigation Sections for the floating header
const navSections = [
    { id: 'construction-administration', label: 'Construction Admin' },
    { id: 'post-occupancy-evaluation', label: 'Post-Occupancy' },
    { id: 'project-management', label: 'Project Management' },
    { id: 'additional-expertise', label: 'Additional Expertise' }
];

export default function ServicePage({ navigateToPage }: ServicePageProps) {
    const [showFilterBar, setShowFilterBar] = useState(true);
    const [activeSection, setActiveSection] = useState<string>('construction-administration');

    // Grouping remaining services for the bottom grid
    const remainingServices = [
        servicesPageData.coreServices[3], // Feasibility Studies
        ...servicesPageData.additionalServices
    ];

    // Handle checking hash on load, scrolling appropriately, and intersection observing
    useEffect(() => {
        // Initial Hash check
        const hash = window.location.hash;
        if (hash) {
            const id = hash.replace('#', '');
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 100, behavior: 'smooth' });
                }
            }, 100);
        }

        const handleScroll = () => {
            // 1. Hide bar when footer is visible
            const footer = document.querySelector('footer');
            if (footer) {
                const rect = footer.getBoundingClientRect();
                setShowFilterBar(rect.top > window.innerHeight - 100);
            } else {
                const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400;
                setShowFilterBar(!isNearBottom);
            }

            // 2. Track which section is currently active
            const sectionElements = navSections.map(s => document.getElementById(s.id));
            let currentActive = navSections[0].id;

            for (const section of sectionElements) {
                if (section) {
                    const rect = section.getBoundingClientRect();
                    // If the top of the section is near or above the middle of the viewport
                    if (rect.top <= window.innerHeight / 2) {
                        currentActive = section.id;
                    }
                }
            }
            setActiveSection(currentActive);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check immediately on mount

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setActiveSection(id);
        const element = document.getElementById(id);
        if (element) {
            const offset = 100; // Account for fixed navbar
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            window.history.pushState(null, '', `#${id}`);
        }
    };

    return (
        <div className="pt-32 pb-24 min-h-screen bg-white relative">

            {/* Page Header */}
            <div className="px-6 md:px-12 max-w-[1600px] mx-auto z-20 mb-16 border-b border-gray-200 pb-16">
                <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none mb-8">
                    {servicesPageData.hero.title}
                </h1>
                <p className="text-2xl md:text-3xl font-light text-gray-600 max-w-4xl leading-snug">
                    {servicesPageData.hero.subtitle}
                </p>
            </div>

            {/* Map through the first 3 Core Services and assign images */}
            {servicesPageData.coreServices.slice(0, 3).map((service, index) => (
                <section key={service.id} id={service.id} className="py-20 border-b border-gray-200 last:border-0 scroll-mt-32">
                    <div className="px-6 md:px-12 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

                        {/* Sticky Sidebar Title */}
                        <div className="lg:col-span-4">
                            <h2 className="text-3xl lg:text-4xl font-light text-gray-900 lg:sticky lg:top-40">
                                {service.title}
                            </h2>
                        </div>

                        {/* Content & Image */}
                        <div className="lg:col-span-8">
                            <div className={`w-full bg-gray-100 overflow-hidden mb-12 ${index % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[16/9]'}`}>
                                <img
                                    src={serviceImages[index]}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-[2s] hover:scale-105"
                                />
                            </div>

                            <div className="space-y-8">
                                <p className="text-xl md:text-2xl font-light text-gray-600 leading-relaxed">
                                    {service.description}
                                </p>

                                <button onClick={() => navigateToPage('contact')} className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 hover:border-gray-500 transition-all mt-6">
                                    <span>Inquire About {service.title}</span>
                                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>

                    </div>
                </section>
            ))}

            {/* Additional Expertise / Remaining Services Section */}
            <section id="additional-expertise" className="py-24 border-b border-gray-200 last:border-0 scroll-mt-32 bg-[#f4f4ef] pb-48">
                <div className="px-6 md:px-12 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">

                    <div className="lg:col-span-4">
                        <h2 className="text-3xl lg:text-4xl font-light text-gray-900 lg:sticky lg:top-40">
                            Additional Expertise
                        </h2>
                    </div>

                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                            {remainingServices.map(service => (
                                <div key={service.id} className="flex flex-col">
                                    <h3 className="text-2xl font-light text-gray-900 mb-4 border-b border-gray-300 pb-4">{service.title}</h3>
                                    {service.description ? (
                                        <p className="text-base font-light text-gray-600 leading-relaxed">
                                            {service.description}
                                        </p>
                                    ) : (
                                        <p className="text-base font-light text-gray-400 italic leading-relaxed">
                                            Specialized consultation and execution tailored to specific project requirements.
                                        </p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* FLOATING FILTER BAR */}
            <div
                className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 w-[95%] max-w-6xl z-50 transition-all duration-500 ease-in-out ${showFilterBar ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
                    }`}
            >
                <div className="grid grid-cols-2 md:grid-cols-4 w-full bg-white/60 backdrop-blur-md border border-gray-300/40 shadow-lg rounded-md overflow-hidden">
                    {navSections.map((section, index) => {
                        const isActive = activeSection === section.id;
                        const borderClasses = `border-gray-400/30 ${index === 0 ? 'border-r border-b md:border-b-0' : ''} ${index === 1 ? 'border-b md:border-b-0 md:border-r' : ''} ${index === 2 ? 'border-r' : ''}`;

                        return (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                onClick={(e) => handleSmoothScroll(e, section.id)}
                                className={`flex justify-center items-center px-4 py-4 text-sm md:text-base transition-colors ${isActive
                                    ? 'bg-[#151515] text-white'
                                    : `text-gray-900 hover:bg-white/40 ${borderClasses}`
                                    }`}
                            >
                                <span className="font-medium truncate text-center">{section.label}</span>
                            </a>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}