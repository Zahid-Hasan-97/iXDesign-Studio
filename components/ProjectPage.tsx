'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Minus, X } from 'lucide-react';
import { projectsData } from '../data';

interface ProjectsPageProps {
  onProjectClick: (id: string) => void;
}

export default function ProjectsPage({ onProjectClick }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [showFilterBar, setShowFilterBar] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string | null>>({
    'Project Type': null,
    'Service': null,
    'Geography': null,
    'Innovation': null,
  });

  // Effect to hide the filter bar when the footer comes into view
  useEffect(() => {
    const handleScroll = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const rect = footer.getBoundingClientRect();
        // If the top of the footer is entering the viewport (minus a 100px buffer), hide the bar
        setShowFilterBar(rect.top > window.innerHeight - 100);
      } else {
        // Fallback if footer isn't found for some reason
        const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400;
        setShowFilterBar(!isNearBottom);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filterCategories = [
    { name: 'Project Type', options: ['Civic/Cultural', 'Eco-Lodging & Communities', 'Higher Education', 'Hospitality', 'K–12 Schools', 'Mixed Use', 'Multi-Family', 'Office/Workplace', 'Parks & Gardens', 'Porch House', 'Ranches', 'Restaurant/Retail', 'Residential', 'Science & Technology', 'Visitor/Nature Centers'] },
    { name: 'Service', options: ['Architecture', 'Interiors', 'Urban Design & Planning', 'Campus Planning'] },
    { name: 'Geography', options: ['Coastal', 'Dry', 'Exurban', 'Mountainous', 'Rural', 'Urban'] },
    { name: 'Innovation', options: ['Adaptive Reuse & Renovation', 'AIA COTE Top Ten Award', 'Mass Timber', 'Net Zero'] }
  ];

  const filteredProjects = projectsData.filter((project) => {
    if (selectedFilters['Project Type'] && project.projectType !== selectedFilters['Project Type']) return false;
    if (selectedFilters['Service'] && project.service !== selectedFilters['Service']) return false;
    if (selectedFilters['Geography'] && project.geography !== selectedFilters['Geography']) return false;
    if (selectedFilters['Innovation'] && project.innovation !== selectedFilters['Innovation']) return false;
    return true;
  });

  const hasActiveFilters = Object.values(selectedFilters).some(val => val !== null);

  return (
    <div className="pt-32 pb-48 min-h-screen relative">

      {/* Header Section */}
      <div className="relative px-6 md:px-12 max-w-[1600px] mx-auto z-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 border-b border-gray-200 pb-8 gap-8">
          <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-light text-gray-900 tracking-tight leading-none">Projects</h1>
        </div>
      </div>

      {/* Display Active Filters (if any) */}
      {hasActiveFilters && (
        <div className="px-6 md:px-12 max-w-[1600px] mx-auto mb-12 flex flex-wrap items-center gap-4 animate-in fade-in slide-in-from-top-4">
          <span className="text-xs uppercase tracking-widest font-semibold text-gray-400">Filters:</span>
          {Object.entries(selectedFilters).map(([key, value]) => {
            if (!value) return null;
            return (
              <span key={key} className="inline-flex items-center space-x-2 bg-gray-100 px-4 py-2 text-xs uppercase tracking-widest font-semibold text-gray-900">
                <span>{value}</span>
                <button onClick={() => setSelectedFilters(prev => ({ ...prev, [key]: null }))} className="hover:text-red-500 transition-colors"><X size={14} strokeWidth={2} /></button>
              </span>
            );
          })}
          <button onClick={() => setSelectedFilters({ 'Project Type': null, 'Service': null, 'Geography': null, 'Innovation': null })} className="text-xs uppercase tracking-widest font-semibold text-gray-500 hover:text-gray-900 underline ml-4 transition-colors">Clear All</button>
        </div>
      )}

      {/* Projects Grid */}
      <div className={`px-6 md:px-12 max-w-[1600px] mx-auto transition-opacity duration-500 ${activeFilter ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-6 lg:gap-x-12 gap-y-16 lg:gap-y-24 items-start">
            {filteredProjects.map((project, index) => {
              let spanClasses = "";
              let aspectClass = "";

              // Create a repeating staggered masonry layout pattern
              switch (index % 6) {
                case 0:
                  spanClasses = "md:col-span-2 lg:col-span-8";
                  aspectClass = "aspect-[4/3] md:aspect-[16/9]";
                  break;
                case 1:
                  spanClasses = "md:col-span-1 lg:col-span-4 lg:mt-32";
                  aspectClass = "aspect-[3/4] md:aspect-[4/5]";
                  break;
                case 2:
                  spanClasses = "md:col-span-1 lg:col-span-4";
                  aspectClass = "aspect-[3/4] md:aspect-[4/5]";
                  break;
                case 3:
                  spanClasses = "md:col-span-2 lg:col-span-8 lg:-mt-16";
                  aspectClass = "aspect-[4/3] md:aspect-[16/9]";
                  break;
                case 4:
                  spanClasses = "md:col-span-1 lg:col-span-6";
                  aspectClass = "aspect-square";
                  break;
                case 5:
                  spanClasses = "md:col-span-1 lg:col-span-6 lg:mt-24";
                  aspectClass = "aspect-[4/3]";
                  break;
              }

              return (
                <article key={project.id} className={`group cursor-pointer flex flex-col ${spanClasses}`} onClick={() => onProjectClick(project.id)}>
                  <div className={`relative overflow-hidden bg-[#f4f4ef] mb-6 w-full ${aspectClass}`}>
                    <img src={project.image} alt={project.title} className="absolute inset-0 object-cover w-full h-full transition-transform duration-1000 ease-out group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex flex-col flex-grow justify-start">
                    {project.projectType && (
                      <p className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-500 mb-3">
                        {project.projectType}
                      </p>
                    )}
                    <h3 className="text-2xl md:text-3xl font-light text-gray-900 leading-snug group-hover:text-gray-600 transition-colors">{project.title}</h3>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-32 flex flex-col items-center justify-center text-center bg-[#f4f4ef]">
            <p className="text-3xl md:text-4xl font-light text-gray-900 mb-8 max-w-2xl">No projects currently match your exact combination of selected filters.</p>
            <button onClick={() => setSelectedFilters({ 'Project Type': null, 'Service': null, 'Geography': null, 'Innovation': null })} className="inline-flex items-center justify-center space-x-3 border border-gray-900 px-8 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gray-900 hover:text-white transition-all duration-300">Clear all filters</button>
          </div>
        )}
      </div>

      {/* FLOATING FILTER BAR */}
      <div
        className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 w-[95%] max-w-6xl z-50 transition-all duration-500 ease-in-out ${showFilterBar ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
          }`}
      >

        {/* Dropdown Panel (Opens Upwards) */}
        <div className={`absolute bottom-full mb-4 left-0 w-full bg-white/95 backdrop-blur-xl transition-all duration-500 origin-bottom overflow-hidden shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)] rounded-xl border border-gray-200/50 ${activeFilter ? 'max-h-[60vh] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
          {filterCategories.map((category) => (
            <div key={`panel-${category.name}`} className={`w-full py-8 px-6 md:px-12 transition-opacity duration-300 ${activeFilter === category.name ? 'block opacity-100' : 'hidden opacity-0'}`}>
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-sm uppercase tracking-widest font-semibold text-gray-400">Select {category.name}</h3>
                {selectedFilters[category.name] && (
                  <button onClick={() => { setSelectedFilters(prev => ({ ...prev, [category.name]: null })); setActiveFilter(null); }} className="text-xs uppercase tracking-[0.2em] font-semibold text-gray-900 border-b border-gray-900 pb-1 hover:text-gray-500 transition-colors">Clear Selection</button>
                )}
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-4 max-h-[40vh] overflow-y-auto">
                {category.options.map(option => (
                  <li key={option}>
                    <button className={`text-left text-lg md:text-xl font-light transition-colors ${selectedFilters[category.name] === option ? 'text-gray-900 font-medium' : 'text-gray-500 hover:text-gray-900'}`} onClick={() => { setSelectedFilters(prev => ({ ...prev, [category.name]: option })); setActiveFilter(null); }}>{option}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* The Frosted Filter Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 w-full bg-white/60 backdrop-blur-md border border-gray-300/40 shadow-lg rounded-md overflow-hidden text-gray-900">
          {filterCategories.map((category, index) => {
            const selectedValue = selectedFilters[category.name];
            const isActive = activeFilter === category.name;

            // Generate distinct borders to match the design (handling both mobile and desktop grids)
            const borderClasses = `border-gray-400/30 ${index === 0 ? 'border-r border-b md:border-b-0' : ''} ${index === 1 ? 'border-b md:border-b-0 md:border-r' : ''} ${index === 2 ? 'border-r' : ''}`;

            return (
              <button
                key={category.name}
                onClick={() => setActiveFilter(isActive ? null : category.name)}
                className={`flex justify-between items-center px-5 md:px-6 py-4 transition-colors hover:bg-white/40 ${borderClasses}`}
              >
                <span className="text-sm md:text-base font-medium truncate pr-3">{selectedValue || category.name}</span>
                {isActive ? <Minus size={18} className="flex-shrink-0 text-gray-700" /> : <Plus size={18} className="flex-shrink-0 text-gray-700" />}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}