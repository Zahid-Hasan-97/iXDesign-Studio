'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Minus, X } from 'lucide-react';
import { peopleData } from '../data';

interface PeoplePageProps {
    onPersonClick: (id: string) => void;
}

export default function PeoplePage({ onPersonClick }: PeoplePageProps) {
    const [activeFilterDropdown, setActiveFilterDropdown] = useState<'Roles' | 'Disciplines' | null>(null);
    const [selectedRole, setSelectedRole] = useState<string | null>(null);
    const [selectedDiscipline, setSelectedDiscipline] = useState<string | null>(null);
    const [showFilterBar, setShowFilterBar] = useState(true);

    // Effect to hide the filter bar when the footer comes into view
    useEffect(() => {
        const handleScroll = () => {
            const footer = document.querySelector('footer');
            if (footer) {
                const rect = footer.getBoundingClientRect();
                // If the top of the footer is entering the viewport (minus a 100px buffer), hide the bar
                setShowFilterBar(rect.top > window.innerHeight - 100);
            } else {
                // Fallback if footer isn't found
                const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400;
                setShowFilterBar(!isNearBottom);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const filters = {
        Roles: ['Partners', 'Principals', 'Associate Principals', 'Associates', 'Staff'],
        Disciplines: ['Architecture', 'Interiors', 'Urban Design & Planning', 'Sustainability', 'Operations']
    };

    const filteredPeople = peopleData.filter(person => {
        if (selectedRole && person.roleCategory !== selectedRole) return false;
        if (selectedDiscipline && person.discipline !== selectedDiscipline) return false;
        return true;
    });

    const hasActiveFilters = selectedRole !== null || selectedDiscipline !== null;

    return (
        <div className="pt-32 pb-48 min-h-screen bg-white relative">
            {/* Header Section */}
            <div className="relative px-6 md:px-12 max-w-[1600px] mx-auto z-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 border-b border-gray-200 pb-8 gap-8">
                    <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none">People</h1>
                </div>
            </div>

            {/* Display Active Filters (if any) */}
            {hasActiveFilters && (
                <div className="px-6 md:px-12 max-w-[1600px] mx-auto mb-12 flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-top-4">
                    <span className="text-xs uppercase tracking-widest font-semibold text-gray-400">Filters:</span>
                    {selectedRole && (
                        <span className="inline-flex items-center space-x-2 bg-gray-100 px-4 py-2 text-xs uppercase tracking-widest font-semibold text-gray-900">
                            <span>{selectedRole}</span>
                            <button onClick={() => setSelectedRole(null)} className="hover:text-red-500 transition-colors"><X size={14} strokeWidth={2} /></button>
                        </span>
                    )}
                    {selectedDiscipline && (
                        <span className="inline-flex items-center space-x-2 bg-gray-100 px-4 py-2 text-xs uppercase tracking-widest font-semibold text-gray-900">
                            <span>{selectedDiscipline}</span>
                            <button onClick={() => setSelectedDiscipline(null)} className="hover:text-red-500 transition-colors"><X size={14} strokeWidth={2} /></button>
                        </span>
                    )}
                    <button onClick={() => { setSelectedRole(null); setSelectedDiscipline(null); }} className="text-xs uppercase tracking-widest font-semibold text-gray-500 hover:text-gray-900 underline ml-4 transition-colors">Clear All</button>
                </div>
            )}

            {/* People Grid */}
            <div className={`px-6 md:px-12 max-w-[1600px] mx-auto transition-opacity duration-500 ${activeFilterDropdown ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {filteredPeople.map((person) => (
                        <article key={person.id} className="group cursor-pointer flex flex-col" onClick={() => onPersonClick(person.id)}>
                            <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 mb-4">
                                <img src={person.image} alt={person.name} className="object-cover w-full h-full grayscale-[20%] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]" />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-lg font-medium text-gray-900 group-hover:text-gray-600 transition-colors">{person.name}</h3>
                                <p className="text-xs uppercase tracking-widest font-semibold text-gray-400 mt-1">{person.title.split(' / ')[1] || person.title}</p>
                            </div>
                        </article>
                    ))}
                </div>
                {filteredPeople.length === 0 && (
                    <div className="py-24 text-center bg-[#f4f4ef]">
                        <p className="text-3xl font-light text-gray-900 mb-6">No team members match the selected filters.</p>
                        <button onClick={() => { setSelectedRole(null); setSelectedDiscipline(null); }} className="inline-flex items-center justify-center space-x-3 border border-gray-900 px-8 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300">Clear all filters</button>
                    </div>
                )}
            </div>

            {/* FLOATING FILTER BAR */}
            <div
                className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 w-[95%] max-w-2xl z-50 transition-all duration-500 ease-in-out ${showFilterBar ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
                    }`}
            >

                {/* Dropdown Panel (Opens Upwards) */}
                <div className={`absolute bottom-full mb-4 left-0 w-full bg-white/95 backdrop-blur-xl transition-all duration-500 origin-bottom overflow-hidden shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)] rounded-xl border border-gray-200/50 ${activeFilterDropdown ? 'max-h-[60vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>

                    {/* Roles Panel */}
                    <div className={`w-full py-8 px-6 md:px-12 transition-opacity duration-300 ${activeFilterDropdown === 'Roles' ? 'block opacity-100' : 'hidden opacity-0 absolute top-0 left-0'}`}>
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-sm uppercase tracking-widest font-semibold text-gray-400">Select Role</h3>
                            {selectedRole && (
                                <button onClick={() => { setSelectedRole(null); setActiveFilterDropdown(null); }} className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 transition-colors">Clear Selection</button>
                            )}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 max-h-[40vh] overflow-y-auto">
                            {filters.Roles.map(role => (
                                <li key={role}>
                                    <button className={`text-left text-lg md:text-xl font-light transition-colors ${selectedRole === role ? 'text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-900'}`} onClick={() => { setSelectedRole(role); setActiveFilterDropdown(null); }}>{role}</button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Disciplines Panel */}
                    <div className={`w-full py-8 px-6 md:px-12 transition-opacity duration-300 ${activeFilterDropdown === 'Disciplines' ? 'block opacity-100' : 'hidden opacity-0 absolute top-0 left-0'}`}>
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-sm uppercase tracking-widest font-semibold text-gray-400">Select Discipline</h3>
                            {selectedDiscipline && (
                                <button onClick={() => { setSelectedDiscipline(null); setActiveFilterDropdown(null); }} className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 transition-colors">Clear Selection</button>
                            )}
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 max-h-[40vh] overflow-y-auto">
                            {filters.Disciplines.map(disc => (
                                <li key={disc}>
                                    <button className={`text-left text-lg md:text-xl font-light transition-colors ${selectedDiscipline === disc ? 'text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-900'}`} onClick={() => { setSelectedDiscipline(disc); setActiveFilterDropdown(null); }}>{disc}</button>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                {/* The Frosted Filter Bar */}
                <div className="grid grid-cols-2 w-full bg-white/60 backdrop-blur-md border border-gray-300/40 shadow-lg rounded-md overflow-hidden text-gray-900">

                    {/* Role Button */}
                    <button
                        onClick={() => setActiveFilterDropdown(activeFilterDropdown === 'Roles' ? null : 'Roles')}
                        className="flex justify-between items-center px-5 md:px-8 py-4 transition-colors hover:bg-white/40 border-r border-gray-400/30"
                    >
                        <span className="text-sm md:text-base font-medium truncate pr-3">{selectedRole || 'Role'}</span>
                        {activeFilterDropdown === 'Roles' ? <Minus size={18} className="flex-shrink-0 text-gray-700" /> : <Plus size={18} className="flex-shrink-0 text-gray-700" />}
                    </button>

                    {/* Discipline Button */}
                    <button
                        onClick={() => setActiveFilterDropdown(activeFilterDropdown === 'Disciplines' ? null : 'Disciplines')}
                        className="flex justify-between items-center px-5 md:px-8 py-4 transition-colors hover:bg-white/40"
                    >
                        <span className="text-sm md:text-base font-medium truncate pr-3">{selectedDiscipline || 'Discipline'}</span>
                        {activeFilterDropdown === 'Disciplines' ? <Minus size={18} className="flex-shrink-0 text-gray-700" /> : <Plus size={18} className="flex-shrink-0 text-gray-700" />}
                    </button>

                </div>
            </div>

        </div>
    );
}