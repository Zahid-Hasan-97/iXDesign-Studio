'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram, Linkedin } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  navigateToPage: (page: Page) => void;
}

export default function Navbar({ currentPage, navigateToPage }: NavbarProps) {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Split desktop links for left and right alignment
  const leftNavLinks = ['Projects', 'People'];
  const rightNavLinks = ['Service', 'Ideas'];

  // Mobile overlay retains all links
  const allNavLinks = ['Projects', 'People', 'Service', 'Ideas', 'News', 'Careers', 'Contact'];

  // Transparent ONLY when on the 'home' page AND not scrolled AND mobile menu is closed
  const isSolidBg = scrolled || mobileMenuOpen || currentPage !== 'home';

  // Helper function to render desktop links
  const renderLink = (link: string) => {
    const pageName = link.toLowerCase() as Page;
    const isActive = (currentPage === pageName) ||
      (currentPage === 'personDetail' && link === 'People') ||
      (currentPage === 'researchDetail' && link === 'Ideas') ||
      (currentPage === 'investigationDetail' && link === 'Ideas');
    return (
      <button
        key={link}
        onClick={() => navigateToPage(pageName)}
        className={`hover:opacity-60 transition-opacity uppercase ${isActive ? 'opacity-50' : ''}`}
      >
        {link}
      </button>
    );
  };

  // Determine logo based on background state
  // Using BLACK logo for the solid whitish background, and WHITE logo for the transparent background
  const logoSrc = isSolidBg
    ? "https://ixdesign.studio/wp-content/uploads/2024/04/LOGO-BLACK.png"
    : "https://ixdesign.studio/wp-content/uploads/2024/04/LOGO-WHITE.png";

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${isSolidBg ? 'bg-white/50 backdrop-blur-xl text-gray-900 py-4 shadow-sm border-b border-gray-100/50' : 'bg-transparent text-white py-6 drop-shadow-md'
          }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-3 items-center">

          {/* Left Side: Desktop Links */}
          <div className="hidden lg:flex justify-start space-x-8 text-base font-semibold">
            {leftNavLinks.map(renderLink)}
          </div>

          {/* Left Side: Mobile Menu Toggle */}
          <div className="flex lg:hidden justify-start z-50">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="hover:opacity-60 transition-opacity"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
            </button>
          </div>

          {/* Center Side: Logo */}
          <div className="flex justify-center z-50">
            <button onClick={() => navigateToPage('home')} className="hover:opacity-70 transition-opacity flex justify-center items-center">
              <img src={logoSrc} alt="iXD Studio" className="h-8 md:h-10 w-auto object-contain" />
            </button>
          </div>

          {/* Right Side: Desktop Links */}
          <div className="hidden lg:flex justify-end space-x-8 text-base font-semibold">
            {rightNavLinks.map(renderLink)}
          </div>

          {/* Right Side: Mobile Empty Spacer (keeps logo perfectly centered on mobile) */}
          <div className="flex lg:hidden justify-end"></div>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 transition-opacity duration-300 ease-in-out pt-32 px-6 md:px-12 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col space-y-6 text-3xl sm:text-4xl font-light text-gray-900">
          {allNavLinks.map((link) => {
            const pageName = link.toLowerCase() as Page;
            return (
              <button
                key={link}
                onClick={() => {
                  navigateToPage(pageName);
                  setMobileMenuOpen(false);
                }}
                className="hover:text-gray-500 transition-colors text-left"
              >
                {link}
              </button>
            );
          })}
        </div>
        <div className="mt-12 flex space-x-6 text-gray-900">
          <a href="#" aria-label="Instagram" className="cursor-pointer hover:opacity-60 transition-opacity">
            <Instagram size={24} strokeWidth={1.5} />
          </a>
          <a href="#" aria-label="LinkedIn" className="cursor-pointer hover:opacity-60 transition-opacity">
            <Linkedin size={24} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </>
  );
}